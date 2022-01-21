"use client";

import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import { useFormStore } from "@/lib/store";
import type { FieldType, FormField as FormFieldType } from "@/lib/types";
import Header from "@/components/Header";
import FieldPalette from "@/components/FieldPalette";
import FormCanvas from "@/components/FormCanvas";
import FieldSettings from "@/components/FieldSettings";
import FormPreview from "@/components/FormPreview";
import ExportModal from "@/components/ExportModal";

export default function HomePage() {
  const { addField, reorderFields, fields, isPreviewMode } = useFormStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeDragData, setActiveDragData] = useState<{
    fromPalette: boolean;
    fieldType?: FieldType;
    field?: FormFieldType;
  } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id as string);

    if (active.data.current?.fromPalette) {
      setActiveDragData({
        fromPalette: true,
        fieldType: active.data.current.fieldType,
      });
    } else if (active.data.current?.type === "canvas-field") {
      setActiveDragData({
        fromPalette: false,
        field: active.data.current.field,
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveId(null);
    setActiveDragData(null);

    if (!over) return;

    // Dragging from palette to canvas
    if (active.data.current?.fromPalette) {
      const fieldType = active.data.current.fieldType as FieldType;

      // If dropped on a specific field, insert after it
      if (over.id !== "form-canvas") {
        const overIndex = fields.findIndex((f) => f.id === over.id);
        if (overIndex >= 0) {
          addField(fieldType, overIndex + 1);
          return;
        }
      }

      // Otherwise append to end
      addField(fieldType);
      return;
    }

    // Reordering within canvas
    if (active.id !== over.id && over.id !== "form-canvas") {
      reorderFields(active.id as string, over.id as string);
    }
  };

  return (
    <div className="flex h-screen flex-col">
      <Header />

      {isPreviewMode ? (
        <FormPreview />
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex flex-1 overflow-hidden">
            <FieldPalette />
            <FormCanvas />
            <FieldSettings />
          </div>

          {/* Drag overlay for visual feedback */}
          <DragOverlay dropAnimation={null}>
            {activeId && activeDragData ? (
              <div className="drag-overlay rounded-lg border border-blue-200 bg-white px-4 py-3 shadow-field-drag">
                {activeDragData.fromPalette ? (
                  <div className="flex items-center gap-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-100 text-xs font-bold text-blue-600">
                      +
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      New {activeDragData.fieldType} field
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-slate-400" viewBox="0 0 16 16" fill="currentColor">
                      <circle cx="5" cy="3" r="1.5" />
                      <circle cx="11" cy="3" r="1.5" />
                      <circle cx="5" cy="8" r="1.5" />
                      <circle cx="11" cy="8" r="1.5" />
                      <circle cx="5" cy="13" r="1.5" />
                      <circle cx="11" cy="13" r="1.5" />
                    </svg>
                    <span className="text-sm font-medium text-slate-700">
                      {activeDragData.field?.label || "Field"}
                    </span>
                  </div>
                )}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      )}

      <ExportModal />
    </div>
  );
}

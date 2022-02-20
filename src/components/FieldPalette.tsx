"use client";

import { useDraggable } from "@dnd-kit/core";
import { FIELD_TYPE_CONFIGS } from "@/lib/types";
import type { FieldType } from "@/lib/types";

interface PaletteItemProps {
  type: FieldType;
  label: string;
  icon: string;
  description: string;
}

function PaletteItem({ type, label, icon, description }: PaletteItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: {
      fromPalette: true,
      fieldType: type,
    },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`palette-item ${isDragging ? "opacity-50 shadow-lg" : ""}`}
    >
      <div className="palette-icon">{icon}</div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium text-slate-700">{label}</div>
        <div className="text-xs text-slate-400">{description}</div>
      </div>
    </div>
  );
}

export default function FieldPalette() {
  return (
    <div className="panel w-64 flex-shrink-0">
      <div className="panel-header">
        <h2>Field Types</h2>
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
          {FIELD_TYPE_CONFIGS.length}
        </span>
      </div>

      <div className="panel-body">
        <p className="mb-3 text-xs text-slate-400">
          Drag a field type onto the canvas to add it to your form.
        </p>

        <div className="space-y-2">
          {FIELD_TYPE_CONFIGS.map((config) => (
            <PaletteItem
              key={config.type}
              type={config.type}
              label={config.label}
              icon={config.icon}
              description={config.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

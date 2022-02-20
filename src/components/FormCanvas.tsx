"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useFormStore } from "@/lib/store";
import FormField from "./FormField";

export default function FormCanvas() {
  const { fields, selectedFieldId, selectField, formTitle, formDescription, setFormDescription } =
    useFormStore();

  const { setNodeRef, isOver } = useDroppable({
    id: "form-canvas",
  });

  const fieldIds = fields.map((f) => f.id);

  const handleCanvasClick = () => {
    selectField(null);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden" onClick={handleCanvasClick}>
      <div className="panel-header">
        <h2>Form Canvas</h2>
        <span className="text-xs text-slate-400">
          {fields.length === 0
            ? "Drop fields here"
            : `${fields.length} field${fields.length > 1 ? "s" : ""}`}
        </span>
      </div>

      <div className="panel-body bg-slate-50/50">
        {/* Form title area */}
        <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-lg font-semibold text-slate-800">{formTitle}</h3>
          <input
            type="text"
            value={formDescription}
            onChange={(e) => setFormDescription(e.target.value)}
            placeholder="Add a form description..."
            className="mt-1 w-full border-0 bg-transparent p-0 text-sm text-slate-500 placeholder-slate-300 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        {/* Droppable canvas */}
        <div
          ref={setNodeRef}
          className={`min-h-[200px] rounded-lg transition-colors ${
            isOver ? "bg-blue-50/50 ring-2 ring-blue-200 ring-inset" : ""
          }`}
        >
          {fields.length === 0 ? (
            <div className="canvas-empty">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                <svg
                  className="h-6 w-6 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-sm font-medium text-slate-600">
                No fields yet
              </h3>
              <p className="text-xs text-slate-400">
                Drag field types from the left panel and drop them here to start
                building your form.
              </p>
            </div>
          ) : (
            <SortableContext items={fieldIds} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">
                {fields.map((field) => (
                  <FormField
                    key={field.id}
                    field={field}
                    isSelected={selectedFieldId === field.id}
                  />
                ))}
              </div>
            </SortableContext>
          )}
        </div>

        {/* Drop hint when dragging over */}
        {isOver && fields.length > 0 && (
          <div className="mt-3 flex items-center justify-center rounded-lg border-2 border-dashed border-blue-300 bg-blue-50/50 py-3">
            <span className="text-xs font-medium text-blue-500">
              Drop here to add field
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

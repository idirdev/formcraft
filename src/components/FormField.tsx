"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { FormField as FormFieldType } from "@/lib/types";
import { useFormStore } from "@/lib/store";

interface FormFieldProps {
  field: FormFieldType;
  isSelected: boolean;
}

export default function FormField({ field, isSelected }: FormFieldProps) {
  const { selectField, removeField, duplicateFieldById } = useFormStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: field.id,
    data: {
      type: "canvas-field",
      field,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectField(field.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeField(field.id);
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    duplicateFieldById(field.id);
  };

  const renderFieldPreview = () => {
    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            disabled
            className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400"
          />
        );

      case "textarea":
        return (
          <textarea
            placeholder={field.placeholder}
            disabled
            rows={3}
            className="w-full resize-none rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400"
          />
        );

      case "select":
        return (
          <select
            disabled
            className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400"
          >
            <option>{field.placeholder || "Select..."}</option>
            {field.options.map((opt, i) => (
              <option key={i}>{opt}</option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <label className="flex items-center gap-2 text-sm text-slate-500">
            <input type="checkbox" disabled className="h-4 w-4 rounded border-slate-300" />
            {field.label}
          </label>
        );

      case "radio":
        return (
          <div className="space-y-1.5">
            {field.options.map((opt, i) => (
              <label key={i} className="flex items-center gap-2 text-sm text-slate-500">
                <input type="radio" name={field.id} disabled className="h-4 w-4 border-slate-300" />
                {opt}
              </label>
            ))}
          </div>
        );

      case "date":
        return (
          <input
            type="date"
            disabled
            className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400"
          />
        );

      case "file":
        return (
          <div className="flex items-center gap-3 rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-3">
            <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <span className="text-sm text-slate-400">{field.placeholder || "Choose a file..."}</span>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={handleClick}
      className={`field-card ${isSelected ? "selected" : ""} ${isDragging ? "dragging" : ""}`}
    >
      {/* Top row: drag handle, label, actions */}
      <div className="mb-2 flex items-start justify-between">
        <div className="flex items-center gap-2">
          {/* Drag handle */}
          <button className="drag-handle" {...attributes} {...listeners}>
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="5" cy="3" r="1.5" />
              <circle cx="11" cy="3" r="1.5" />
              <circle cx="5" cy="8" r="1.5" />
              <circle cx="11" cy="8" r="1.5" />
              <circle cx="5" cy="13" r="1.5" />
              <circle cx="11" cy="13" r="1.5" />
            </svg>
          </button>

          {/* Field label */}
          {field.type !== "checkbox" && (
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium text-slate-700">{field.label}</span>
              {field.required && <span className="text-xs text-red-500">*</span>}
            </div>
          )}

          {/* Type badge */}
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {field.type}
          </span>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-0.5">
          <button onClick={handleDuplicate} className="btn-ghost" title="Duplicate field">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button onClick={handleDelete} className="btn-ghost hover:!bg-red-50 hover:!text-red-500" title="Delete field">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Field preview */}
      <div className="pl-7">{renderFieldPreview()}</div>

      {/* Helper text */}
      {field.helperText && (
        <p className="mt-1.5 pl-7 text-xs text-slate-400">{field.helperText}</p>
      )}
    </div>
  );
}

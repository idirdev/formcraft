"use client";

import { useFormBuilder } from "@/hooks/useFormBuilder";
import type { ValidationRule } from "@/lib/types";

export default function FieldSettings() {
  const {
    selectedField,
    updateField,
    removeField,
    duplicateFieldById,
    canMoveUp,
    canMoveDown,
    moveSelectedUp,
    moveSelectedDown,
  } = useFormBuilder();

  if (!selectedField) {
    return (
      <div className="panel w-72 flex-shrink-0">
        <div className="panel-header">
          <h2>Field Settings</h2>
        </div>
        <div className="panel-body">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
              <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
              </svg>
            </div>
            <p className="text-sm text-slate-500">Select a field to edit its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const field = selectedField;
  const hasOptions = field.type === "select" || field.type === "radio";
  const hasPlaceholder = !["checkbox", "radio", "file"].includes(field.type);
  const hasMinMax = field.type === "number";
  const hasMinMaxLength = ["text", "email", "textarea"].includes(field.type);

  const handleUpdateOptions = (index: number, value: string) => {
    const newOptions = [...field.options];
    newOptions[index] = value;
    updateField(field.id, { options: newOptions });
  };

  const handleAddOption = () => {
    updateField(field.id, {
      options: [...field.options, `Option ${field.options.length + 1}`],
    });
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = field.options.filter((_, i) => i !== index);
    updateField(field.id, { options: newOptions });
  };

  const handleAddValidation = (type: ValidationRule["type"]) => {
    const existing = field.validation.find((v) => v.type === type);
    if (existing) return;

    const defaultMessages: Record<string, string> = {
      minLength: "Minimum length not met",
      maxLength: "Maximum length exceeded",
      min: "Value too low",
      max: "Value too high",
      pattern: "Invalid format",
      fileSize: "File too large",
      fileTypes: "Invalid file type",
    };

    const newRule: ValidationRule = {
      type,
      value: "",
      message: defaultMessages[type] || "Validation failed",
    };

    updateField(field.id, {
      validation: [...field.validation, newRule],
    });
  };

  const handleUpdateValidation = (index: number, updates: Partial<ValidationRule>) => {
    const newValidation = field.validation.map((v, i) =>
      i === index ? { ...v, ...updates } : v
    );
    updateField(field.id, { validation: newValidation });
  };

  const handleRemoveValidation = (index: number) => {
    updateField(field.id, {
      validation: field.validation.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="panel w-72 flex-shrink-0">
      <div className="panel-header">
        <h2>Field Settings</h2>
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600">
          {field.type}
        </span>
      </div>

      <div className="panel-body space-y-5">
        {/* Label */}
        <div>
          <label className="settings-label">Label</label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => updateField(field.id, { label: e.target.value })}
            className="settings-input"
          />
        </div>

        {/* Placeholder */}
        {hasPlaceholder && (
          <div>
            <label className="settings-label">Placeholder</label>
            <input
              type="text"
              value={field.placeholder}
              onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
              className="settings-input"
            />
          </div>
        )}

        {/* Helper text */}
        <div>
          <label className="settings-label">Helper Text</label>
          <input
            type="text"
            value={field.helperText}
            onChange={(e) => updateField(field.id, { helperText: e.target.value })}
            className="settings-input"
            placeholder="Shown below the field..."
          />
        </div>

        {/* Required toggle */}
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-slate-700">Required</label>
          <button
            onClick={() => updateField(field.id, { required: !field.required })}
            className={`toggle-track ${field.required ? "active" : ""}`}
          >
            <div className="toggle-thumb" />
          </button>
        </div>

        {/* Options (for select/radio) */}
        {hasOptions && (
          <div>
            <label className="settings-label">Options</label>
            <div className="space-y-2">
              {field.options.map((opt, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center text-xs text-slate-400">
                    {i + 1}.
                  </span>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) => handleUpdateOptions(i, e.target.value)}
                    className="settings-input flex-1"
                  />
                  <button
                    onClick={() => handleRemoveOption(i)}
                    className="btn-ghost flex-shrink-0 hover:!text-red-500"
                    disabled={field.options.length <= 1}
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              <button
                onClick={handleAddOption}
                className="flex w-full items-center justify-center gap-1 rounded-md border border-dashed border-slate-300 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-600"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Add option
              </button>
            </div>
          </div>
        )}

        {/* File-specific settings */}
        {field.type === "file" && (
          <>
            <div>
              <label className="settings-label">Accepted file types</label>
              <input
                type="text"
                value={field.accept || ""}
                onChange={(e) => updateField(field.id, { accept: e.target.value })}
                className="settings-input"
                placeholder=".pdf,.png,.jpg"
              />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">Multiple files</label>
              <button
                onClick={() => updateField(field.id, { multiple: !field.multiple })}
                className={`toggle-track ${field.multiple ? "active" : ""}`}
              >
                <div className="toggle-thumb" />
              </button>
            </div>
          </>
        )}

        {/* Validation rules */}
        <div>
          <label className="settings-label">Validation Rules</label>
          <div className="space-y-2">
            {field.validation.map((rule, i) => (
              <div key={i} className="rounded-md border border-slate-200 bg-slate-50 p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-medium capitalize text-slate-600">
                    {rule.type.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <button onClick={() => handleRemoveValidation(i)} className="btn-ghost">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <input
                  type={typeof rule.value === "number" ? "number" : "text"}
                  value={rule.value}
                  onChange={(e) =>
                    handleUpdateValidation(i, {
                      value: e.target.type === "number" ? Number(e.target.value) : e.target.value,
                    })
                  }
                  className="settings-input mb-1.5 text-xs"
                  placeholder="Value..."
                />
                <input
                  type="text"
                  value={rule.message}
                  onChange={(e) => handleUpdateValidation(i, { message: e.target.value })}
                  className="settings-input text-xs"
                  placeholder="Error message..."
                />
              </div>
            ))}

            {/* Add validation rule buttons */}
            <div className="flex flex-wrap gap-1">
              {hasMinMaxLength && (
                <>
                  <button
                    onClick={() => handleAddValidation("minLength")}
                    className="rounded border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100"
                    disabled={field.validation.some((v) => v.type === "minLength")}
                  >
                    + Min Length
                  </button>
                  <button
                    onClick={() => handleAddValidation("maxLength")}
                    className="rounded border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100"
                    disabled={field.validation.some((v) => v.type === "maxLength")}
                  >
                    + Max Length
                  </button>
                </>
              )}
              {hasMinMax && (
                <>
                  <button
                    onClick={() => handleAddValidation("min")}
                    className="rounded border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100"
                    disabled={field.validation.some((v) => v.type === "min")}
                  >
                    + Min Value
                  </button>
                  <button
                    onClick={() => handleAddValidation("max")}
                    className="rounded border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100"
                    disabled={field.validation.some((v) => v.type === "max")}
                  >
                    + Max Value
                  </button>
                </>
              )}
              <button
                onClick={() => handleAddValidation("pattern")}
                className="rounded border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 hover:bg-slate-100"
                disabled={field.validation.some((v) => v.type === "pattern")}
              >
                + Pattern
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-slate-200" />

        {/* Move / Duplicate / Delete actions */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              onClick={moveSelectedUp}
              disabled={!canMoveUp}
              className="btn-secondary flex-1 text-xs disabled:opacity-40"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
              Move Up
            </button>
            <button
              onClick={moveSelectedDown}
              disabled={!canMoveDown}
              className="btn-secondary flex-1 text-xs disabled:opacity-40"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
              Move Down
            </button>
          </div>

          <button
            onClick={() => duplicateFieldById(field.id)}
            className="btn-secondary w-full text-xs"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Duplicate Field
          </button>

          <button
            onClick={() => removeField(field.id)}
            className="btn-danger w-full"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete Field
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useFormStore } from "@/lib/store";
import type { FormField } from "@/lib/types";

export default function FormPreview() {
  const { fields, formTitle, formDescription, togglePreviewMode } = useFormStore();
  const [formValues, setFormValues] = useState<Record<string, string | boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (fieldId: string, value: string | boolean) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));
    // Clear error on change
    if (errors[fieldId]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[fieldId];
        return copy;
      });
    }
  };

  const validateField = (field: FormField): string | null => {
    const value = formValues[field.id];

    if (field.required) {
      if (value === undefined || value === "" || value === false) {
        return `${field.label} is required`;
      }
    }

    const strValue = typeof value === "string" ? value : "";

    for (const rule of field.validation) {
      switch (rule.type) {
        case "minLength":
          if (strValue.length < Number(rule.value)) return rule.message;
          break;
        case "maxLength":
          if (strValue.length > Number(rule.value)) return rule.message;
          break;
        case "min":
          if (Number(strValue) < Number(rule.value)) return rule.message;
          break;
        case "max":
          if (Number(strValue) > Number(rule.value)) return rule.message;
          break;
        case "pattern":
          if (rule.value && !new RegExp(String(rule.value)).test(strValue)) return rule.message;
          break;
      }
    }

    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const error = validateField(field);
      if (error) newErrors[field.id] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormValues({});
    setErrors({});
    setSubmitted(false);
  };

  const renderField = (field: FormField) => {
    const error = errors[field.id];
    const inputClass = `preview-field-input ${error ? "!border-red-400 !ring-red-200" : ""}`;

    switch (field.type) {
      case "text":
      case "email":
      case "number":
        return (
          <input
            type={field.type}
            value={(formValues[field.id] as string) || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            className={inputClass}
          />
        );

      case "textarea":
        return (
          <textarea
            value={(formValues[field.id] as string) || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder={field.placeholder}
            rows={4}
            className={`${inputClass} resize-y`}
          />
        );

      case "select":
        return (
          <select
            value={(formValues[field.id] as string) || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
            className={inputClass}
          >
            <option value="">{field.placeholder || "Select..."}</option>
            {field.options.map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "checkbox":
        return (
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={!!formValues[field.id]}
              onChange={(e) => handleChange(field.id, e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-700">{field.label}</span>
          </label>
        );

      case "radio":
        return (
          <div className="space-y-2">
            {field.options.map((opt, i) => (
              <label key={i} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="radio"
                  name={field.id}
                  value={opt}
                  checked={formValues[field.id] === opt}
                  onChange={() => handleChange(field.id, opt)}
                  className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">{opt}</span>
              </label>
            ))}
          </div>
        );

      case "date":
        return (
          <input
            type="date"
            value={(formValues[field.id] as string) || ""}
            onChange={(e) => handleChange(field.id, e.target.value)}
            className={inputClass}
          />
        );

      case "file":
        return (
          <input
            type="file"
            accept={field.accept}
            multiple={field.multiple}
            onChange={(e) => handleChange(field.id, e.target.files?.[0]?.name || "")}
            className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100"
          />
        );

      default:
        return null;
    }
  };

  if (fields.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8">
        <p className="mb-4 text-sm text-slate-500">No fields to preview. Add some fields first.</p>
        <button onClick={togglePreviewMode} className="btn-primary">
          Back to Editor
        </button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex flex-1 items-center justify-center bg-slate-50 p-8">
        <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
            <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-slate-800">Form Submitted!</h3>
          <p className="mb-2 text-sm text-slate-500">
            This is a preview. In production, data would be sent to your backend.
          </p>

          {/* Show submitted values */}
          <div className="my-4 rounded-lg bg-slate-50 p-4 text-left">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Submitted Data</h4>
            <div className="space-y-1.5">
              {fields.map((field) => {
                const val = formValues[field.id];
                if (val === undefined || val === "") return null;
                return (
                  <div key={field.id} className="flex justify-between text-sm">
                    <span className="font-medium text-slate-600">{field.label}:</span>
                    <span className="text-slate-500">{String(val)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <button onClick={handleReset} className="btn-primary">
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 items-start justify-center overflow-y-auto bg-slate-50 p-8">
      <form onSubmit={handleSubmit} className="preview-form">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">{formTitle}</h2>
          {formDescription && (
            <p className="mt-1 text-sm text-slate-500">{formDescription}</p>
          )}
        </div>

        {fields.map((field) => (
          <div key={field.id}>
            {field.type !== "checkbox" && (
              <label className="preview-field-label">
                {field.label}
                {field.required && <span className="ml-0.5 text-red-500">*</span>}
              </label>
            )}

            {renderField(field)}

            {field.helperText && (
              <p className="mt-1 text-xs text-slate-400">{field.helperText}</p>
            )}

            {errors[field.id] && (
              <p className="mt-1 text-xs text-red-500">{errors[field.id]}</p>
            )}
          </div>
        ))}

        <div className="flex gap-3 pt-2">
          <button type="submit" className="btn-primary flex-1">
            Submit
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

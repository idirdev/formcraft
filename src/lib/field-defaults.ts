import { v4 as uuidv4 } from "uuid";
import type { FieldType, FormField } from "./types";

const BASE_DEFAULTS: Pick<FormField, "required" | "helperText" | "validation" | "options"> = {
  required: false,
  helperText: "",
  validation: [],
  options: [],
};

const FIELD_DEFAULTS: Record<FieldType, Partial<FormField>> = {
  text: {
    label: "Text Field",
    placeholder: "Enter text...",
  },
  email: {
    label: "Email Address",
    placeholder: "you@example.com",
    validation: [
      {
        type: "pattern",
        value: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
        message: "Please enter a valid email address",
      },
    ],
  },
  number: {
    label: "Number Field",
    placeholder: "0",
  },
  textarea: {
    label: "Message",
    placeholder: "Type your message here...",
  },
  select: {
    label: "Select Option",
    placeholder: "Choose an option...",
    options: ["Option 1", "Option 2", "Option 3"],
  },
  checkbox: {
    label: "I agree to the terms",
    placeholder: "",
  },
  radio: {
    label: "Choose One",
    placeholder: "",
    options: ["Option A", "Option B", "Option C"],
  },
  date: {
    label: "Date",
    placeholder: "Select a date...",
  },
  file: {
    label: "Upload File",
    placeholder: "Choose a file...",
    accept: ".pdf,.doc,.docx,.png,.jpg",
    multiple: false,
    validation: [
      {
        type: "fileSize",
        value: 5242880,
        message: "File size must be under 5MB",
      },
    ],
  },
};

export function createField(type: FieldType): FormField {
  const defaults = FIELD_DEFAULTS[type];
  return {
    id: uuidv4(),
    type,
    label: defaults.label ?? "Untitled Field",
    placeholder: defaults.placeholder ?? "",
    required: defaults.required ?? BASE_DEFAULTS.required,
    options: defaults.options ? [...defaults.options] : [...BASE_DEFAULTS.options],
    validation: defaults.validation ? [...defaults.validation] : [...BASE_DEFAULTS.validation],
    helperText: defaults.helperText ?? BASE_DEFAULTS.helperText,
    accept: defaults.accept,
    multiple: defaults.multiple,
  };
}

export function duplicateField(field: FormField): FormField {
  return {
    ...field,
    id: uuidv4(),
    label: `${field.label} (copy)`,
    options: [...field.options],
    validation: field.validation.map((v) => ({ ...v })),
  };
}

export type FieldType =
  | "text"
  | "email"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "file";

export interface ValidationRule {
  type: "minLength" | "maxLength" | "min" | "max" | "pattern" | "fileSize" | "fileTypes";
  value: string | number;
  message: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder: string;
  required: boolean;
  options: string[];
  validation: ValidationRule[];
  helperText: string;
  accept?: string;
  multiple?: boolean;
}

export interface FormSchema {
  title: string;
  description: string;
  fields: FormField[];
  version: string;
  createdAt: string;
}

export interface FieldTypeConfig {
  type: FieldType;
  label: string;
  icon: string;
  description: string;
}

export const FIELD_TYPE_CONFIGS: FieldTypeConfig[] = [
  { type: "text", label: "Text Input", icon: "T", description: "Single-line text" },
  { type: "email", label: "Email", icon: "@", description: "Email address" },
  { type: "number", label: "Number", icon: "#", description: "Numeric value" },
  { type: "textarea", label: "Text Area", icon: "\u00B6", description: "Multi-line text" },
  { type: "select", label: "Dropdown", icon: "\u25BC", description: "Select from options" },
  { type: "checkbox", label: "Checkbox", icon: "\u2611", description: "Toggle on/off" },
  { type: "radio", label: "Radio Group", icon: "\u25C9", description: "Choose one option" },
  { type: "date", label: "Date Picker", icon: "\uD83D\uDCC5", description: "Calendar date" },
  { type: "file", label: "File Upload", icon: "\uD83D\uDCC1", description: "Upload files" },
];

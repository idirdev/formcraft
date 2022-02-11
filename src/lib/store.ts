import { create } from "zustand";
import type { FieldType, FormField, FormSchema } from "./types";
import { createField, duplicateField } from "./field-defaults";

interface FormBuilderState {
  fields: FormField[];
  selectedFieldId: string | null;
  formTitle: string;
  formDescription: string;
  isPreviewMode: boolean;
  showExportModal: boolean;

  // Field actions
  addField: (type: FieldType, index?: number) => void;
  removeField: (id: string) => void;
  updateField: (id: string, updates: Partial<FormField>) => void;
  duplicateFieldById: (id: string) => void;
  reorderFields: (activeId: string, overId: string) => void;
  moveField: (fromIndex: number, toIndex: number) => void;

  // Selection
  selectField: (id: string | null) => void;

  // Form metadata
  setFormTitle: (title: string) => void;
  setFormDescription: (description: string) => void;

  // Modes
  togglePreviewMode: () => void;
  setPreviewMode: (mode: boolean) => void;
  setShowExportModal: (show: boolean) => void;

  // Export
  getFormSchema: () => FormSchema;

  // Bulk
  clearAllFields: () => void;
}

export const useFormStore = create<FormBuilderState>((set, get) => ({
  fields: [],
  selectedFieldId: null,
  formTitle: "Untitled Form",
  formDescription: "",
  isPreviewMode: false,
  showExportModal: false,

  addField: (type, index) => {
    const newField = createField(type);
    set((state) => {
      const fields = [...state.fields];
      if (index !== undefined && index >= 0 && index <= fields.length) {
        fields.splice(index, 0, newField);
      } else {
        fields.push(newField);
      }
      return { fields, selectedFieldId: newField.id };
    });
  },

  removeField: (id) => {
    set((state) => ({
      fields: state.fields.filter((f) => f.id !== id),
      selectedFieldId: state.selectedFieldId === id ? null : state.selectedFieldId,
    }));
  },

  updateField: (id, updates) => {
    set((state) => ({
      fields: state.fields.map((f) => (f.id === id ? { ...f, ...updates } : f)),
    }));
  },

  duplicateFieldById: (id) => {
    set((state) => {
      const fieldIndex = state.fields.findIndex((f) => f.id === id);
      if (fieldIndex === -1) return state;
      const dup = duplicateField(state.fields[fieldIndex]);
      const fields = [...state.fields];
      fields.splice(fieldIndex + 1, 0, dup);
      return { fields, selectedFieldId: dup.id };
    });
  },

  reorderFields: (activeId, overId) => {
    set((state) => {
      const oldIndex = state.fields.findIndex((f) => f.id === activeId);
      const newIndex = state.fields.findIndex((f) => f.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const fields = [...state.fields];
      const [moved] = fields.splice(oldIndex, 1);
      fields.splice(newIndex, 0, moved);
      return { fields };
    });
  },

  moveField: (fromIndex, toIndex) => {
    set((state) => {
      if (fromIndex < 0 || fromIndex >= state.fields.length) return state;
      if (toIndex < 0 || toIndex >= state.fields.length) return state;
      const fields = [...state.fields];
      const [moved] = fields.splice(fromIndex, 1);
      fields.splice(toIndex, 0, moved);
      return { fields };
    });
  },

  selectField: (id) => set({ selectedFieldId: id }),

  setFormTitle: (title) => set({ formTitle: title }),
  setFormDescription: (description) => set({ formDescription: description }),

  togglePreviewMode: () => set((state) => ({ isPreviewMode: !state.isPreviewMode, selectedFieldId: null })),
  setPreviewMode: (mode) => set({ isPreviewMode: mode, selectedFieldId: null }),
  setShowExportModal: (show) => set({ showExportModal: show }),

  getFormSchema: () => {
    const state = get();
    return {
      title: state.formTitle,
      description: state.formDescription,
      fields: state.fields.map(({ id, ...rest }) => ({ id, ...rest })),
      version: "1.0.0",
      createdAt: new Date().toISOString(),
    };
  },

  clearAllFields: () => set({ fields: [], selectedFieldId: null }),
}));

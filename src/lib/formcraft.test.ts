import { describe, it, expect, beforeEach } from "vitest";
import { createField, duplicateField } from "./field-defaults";
import { useFormStore } from "./store";

describe("createField", () => {
  it("creates a text field with correct type", () => {
    const field = createField("text");
    expect(field.type).toBe("text");
    expect(field.label).toBe("Text Field");
  });
  it("creates email field with validation", () => {
    const field = createField("email");
    expect(field.type).toBe("email");
    expect(field.validation.length).toBeGreaterThan(0);
  });
  it("creates select field with options", () => {
    const field = createField("select");
    expect(field.options.length).toBeGreaterThan(0);
  });
  it("creates radio field with options", () => {
    const field = createField("radio");
    expect(field.options.length).toBeGreaterThan(0);
  });
  it("generates unique ids for each field", () => {
    const f1 = createField("text");
    const f2 = createField("text");
    expect(f1.id).not.toBe(f2.id);
  });
  it("fields start with required=false", () => {
    expect(createField("text").required).toBe(false);
  });
  it("creates all supported field types without error", () => {
    const types = ["text","email","number","textarea","select","checkbox","radio","date","file"] as const;
    for (const type of types) {
      expect(() => createField(type)).not.toThrow();
    }
  });
});

describe("duplicateField", () => {
  it("creates a copy with a new id", () => {
    const original = createField("text");
    const copy = duplicateField(original);
    expect(copy.id).not.toBe(original.id);
    expect(copy.type).toBe(original.type);
    expect(copy.label).toContain(original.label);
  });
  it("deep copies options array", () => {
    const original = createField("select");
    const copy = duplicateField(original);
    copy.options.push("new option");
    expect(original.options).not.toContain("new option");
  });
});

describe("FormStore", () => {
  beforeEach(() => {
    useFormStore.setState({
      fields: [],
      selectedFieldId: null,
      formTitle: "Untitled Form",
      formDescription: "",
      isPreviewMode: false,
      showExportModal: false,
    });
  });

  it("starts with empty fields", () => {
    expect(useFormStore.getState().fields).toHaveLength(0);
  });

  it("addField adds a field", () => {
    useFormStore.getState().addField("text");
    expect(useFormStore.getState().fields).toHaveLength(1);
    expect(useFormStore.getState().fields[0].type).toBe("text");
  });

  it("addField selects the new field", () => {
    useFormStore.getState().addField("email");
    const { selectedFieldId, fields } = useFormStore.getState();
    expect(selectedFieldId).toBe(fields[0].id);
  });

  it("removeField removes a field", () => {
    useFormStore.getState().addField("text");
    const { fields, removeField } = useFormStore.getState();
    removeField(fields[0].id);
    expect(useFormStore.getState().fields).toHaveLength(0);
  });

  it("updateField updates field properties", () => {
    useFormStore.getState().addField("text");
    const { fields, updateField } = useFormStore.getState();
    updateField(fields[0].id, { label: "New Label", required: true });
    const updated = useFormStore.getState().fields[0];
    expect(updated.label).toBe("New Label");
    expect(updated.required).toBe(true);
  });

  it("selectField updates selectedFieldId", () => {
    useFormStore.getState().addField("text");
    const field = useFormStore.getState().fields[0];
    useFormStore.getState().selectField(field.id);
    expect(useFormStore.getState().selectedFieldId).toBe(field.id);
  });

  it("setFormTitle updates the title", () => {
    useFormStore.getState().setFormTitle("My Form");
    expect(useFormStore.getState().formTitle).toBe("My Form");
  });

  it("setFormDescription updates description", () => {
    useFormStore.getState().setFormDescription("A form description");
    expect(useFormStore.getState().formDescription).toBe("A form description");
  });

  it("togglePreviewMode flips mode", () => {
    expect(useFormStore.getState().isPreviewMode).toBe(false);
    useFormStore.getState().togglePreviewMode();
    expect(useFormStore.getState().isPreviewMode).toBe(true);
    useFormStore.getState().togglePreviewMode();
    expect(useFormStore.getState().isPreviewMode).toBe(false);
  });

  it("clearAllFields empties fields array", () => {
    useFormStore.getState().addField("text");
    useFormStore.getState().addField("email");
    useFormStore.getState().clearAllFields();
    expect(useFormStore.getState().fields).toHaveLength(0);
  });

  it("getFormSchema returns schema with fields and title", () => {
    useFormStore.getState().setFormTitle("Test Form");
    useFormStore.getState().addField("text");
    const schema = useFormStore.getState().getFormSchema();
    expect(schema.title).toBe("Test Form");
    expect(schema.fields).toHaveLength(1);
    expect(schema.version).toBeDefined();
  });
});

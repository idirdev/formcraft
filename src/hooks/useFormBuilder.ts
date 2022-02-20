import { useMemo } from "react";
import { useFormStore } from "@/lib/store";
import type { FormField } from "@/lib/types";

export function useFormBuilder() {
  const store = useFormStore();

  const selectedField: FormField | null = useMemo(() => {
    if (!store.selectedFieldId) return null;
    return store.fields.find((f) => f.id === store.selectedFieldId) ?? null;
  }, [store.fields, store.selectedFieldId]);

  const fieldCount = store.fields.length;

  const hasFields = fieldCount > 0;

  const requiredFieldCount = useMemo(
    () => store.fields.filter((f) => f.required).length,
    [store.fields]
  );

  const fieldTypeBreakdown = useMemo(() => {
    const breakdown: Record<string, number> = {};
    store.fields.forEach((f) => {
      breakdown[f.type] = (breakdown[f.type] || 0) + 1;
    });
    return breakdown;
  }, [store.fields]);

  const selectedFieldIndex = useMemo(() => {
    if (!store.selectedFieldId) return -1;
    return store.fields.findIndex((f) => f.id === store.selectedFieldId);
  }, [store.fields, store.selectedFieldId]);

  const canMoveUp = selectedFieldIndex > 0;
  const canMoveDown = selectedFieldIndex >= 0 && selectedFieldIndex < fieldCount - 1;

  const moveSelectedUp = () => {
    if (canMoveUp) {
      store.moveField(selectedFieldIndex, selectedFieldIndex - 1);
    }
  };

  const moveSelectedDown = () => {
    if (canMoveDown) {
      store.moveField(selectedFieldIndex, selectedFieldIndex + 1);
    }
  };

  return {
    ...store,
    selectedField,
    fieldCount,
    hasFields,
    requiredFieldCount,
    fieldTypeBreakdown,
    selectedFieldIndex,
    canMoveUp,
    canMoveDown,
    moveSelectedUp,
    moveSelectedDown,
  };
}

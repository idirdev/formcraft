# FormCraft

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A drag-and-drop form builder with live preview and JSON export. Build forms visually with an intuitive 3-panel interface — no code required.

## Features

- **Drag & Drop** — Drag field types from the palette onto the canvas. Reorder fields by dragging within the canvas.
- **9 Field Types** — Text, Email, Number, Textarea, Select (dropdown), Checkbox, Radio Group, Date Picker, File Upload.
- **Live Preview** — Toggle preview mode to see exactly how the form looks and behaves for end users, with working validation.
- **Field Configuration** — Edit labels, placeholders, helper text, required toggle, dropdown/radio options, and file upload settings.
- **Validation Rules** — Add min/max length, min/max value, and regex pattern rules with custom error messages per field.
- **JSON Export** — Export the full form schema as JSON. Copy to clipboard or download as a `.json` file.
- **Duplicate & Reorder** — Duplicate any field with one click. Move fields up/down via buttons or drag-and-drop.
- **Responsive Panels** — 3-panel layout: Field Palette (left), Form Canvas (center), Field Settings (right).

## Tech Stack

| Layer       | Technology                            |
| ----------- | ------------------------------------- |
| Framework   | Next.js 15 (App Router)               |
| Language    | TypeScript 5.7                        |
| Styling     | Tailwind CSS 3.4                      |
| Drag & Drop | @dnd-kit/core + @dnd-kit/sortable     |
| State       | Zustand 5                             |
| IDs         | uuid v11                              |

## Getting Started

```bash
# Clone the repository
git clone https://github.com/idirdev/formcraft.git
cd formcraft

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/
    globals.css        # Tailwind directives + custom component styles
    layout.tsx         # Root HTML layout with metadata
    page.tsx           # Main page — DndContext, 3-panel builder
  components/
    Header.tsx         # Top bar: logo, form title, Preview/Edit toggle, Export
    FieldPalette.tsx   # Left panel: draggable field type cards
    FormCanvas.tsx     # Center panel: droppable + sortable field list
    FormField.tsx      # Individual field card with drag handle and controls
    FieldSettings.tsx  # Right panel: edit selected field properties
    FormPreview.tsx    # Full preview mode with validation and submit
    ExportModal.tsx    # Modal with JSON schema, copy, and download
  lib/
    types.ts           # TypeScript types and field type config
    store.ts           # Zustand store: fields, selection, actions
    field-defaults.ts  # Default values for each field type
  hooks/
    useFormBuilder.ts  # Hook with computed values (selected field, counts)
```

## How It Works

1. **Add fields** by dragging from the left palette onto the canvas.
2. **Select a field** by clicking it to open its settings in the right panel.
3. **Configure** the label, placeholder, validation rules, and options.
4. **Reorder** fields by dragging them up or down on the canvas.
5. **Preview** the form by clicking the Preview button in the header.
6. **Export** the form schema as JSON via the Export button.

## License

MIT

---

## 🇫🇷 Français

Constructeur de formulaires par glisser-déposer avec aperçu en direct et export JSON. Créez des formulaires visuellement avec une interface à 3 panneaux intuitive — sans code requis.

### Fonctionnalités

- **Glisser-Déposer** — Faites glisser des types de champs depuis la palette vers le canvas
- **9 types de champs** — Texte, Email, Nombre, Textarea, Select, Case à cocher, Groupe radio, Date, Upload
- **Aperçu en direct** — Basculez en mode aperçu pour voir exactement le rendu final
- **Configuration des champs** — Modifiez les libellés, placeholders, textes d'aide, règles de validation
- **Export JSON** — Exportez le schéma complet du formulaire en JSON
- **Interface 3 panneaux** — Palette (gauche), Canvas (centre), Paramètres (droite)

### Démarrage rapide

```bash
npm install
npm run dev
```

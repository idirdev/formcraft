import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormCraft - Drag & Drop Form Builder",
  description:
    "Build beautiful forms with an intuitive drag-and-drop interface. Supports 9 field types, live preview, field validation, and JSON export.",
  keywords: ["form builder", "drag and drop", "react", "nextjs", "formcraft"],
  authors: [{ name: "idirdev", url: "https://github.com/idirdev" }],
  openGraph: {
    title: "FormCraft - Drag & Drop Form Builder",
    description: "Build beautiful forms with drag-and-drop simplicity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}

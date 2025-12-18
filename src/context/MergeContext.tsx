import React, { createContext, useContext, useState } from "react";
import { Paragraph } from "docx";

export interface SectionData {
  title?: string;
  paragraphs?: string;
  fontFamily?: string;
  titleSize?: number;
  bodySize?: number;
  lineSpacing?: number;
  structuredParagraphs?: Paragraph[];

  // List of Figures
  figures?: { number: string; caption: string; page: string }[];

  // List of Tables
  tables?: { number: string; title: string; page: string }[];

  // Custom numbering
  startNumber?: number;
}

interface MergeContextType {
  mergedSections: SectionData[];
  addSection: (section: SectionData | string) => void;
  clearAll: () => void;
  deleteSection: (index: number) => void;
  reorderSections: (from: number, to: number) => void;
}

const MergeContext = createContext<MergeContextType | undefined>(undefined);

export const MergeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mergedSections, setMergedSections] = useState<SectionData[]>([]);

  const addSection = (section: SectionData | string) => {
    // ---------- STRING SECTIONS ----------
    if (typeof section === "string") {
      const title = section.trim();

      setMergedSections((prev) => {
        const index = prev.findIndex(
          (s) => s.title?.toUpperCase() === title.toUpperCase()
        );

        // Special case: List of Figures
        if (title.toUpperCase() === "LIST OF FIGURES") {
          const newSection: SectionData = {
            title: "List of Figures",
            figures: [],
          };

          if (index !== -1) {
            const updated = [...prev];
            updated[index] = newSection;
            return updated;
          }

          return [...prev, newSection];
        }

        // Special case: List of Tables
        if (title.toUpperCase() === "LIST OF TABLES") {
          const newSection: SectionData = {
            title: "List of Tables",
            tables: [],
          };

          if (index !== -1) {
            const updated = [...prev];
            updated[index] = newSection;
            return updated;
          }

          return [...prev, newSection];
        }

        // Normal string section
        const newSection: SectionData = { title };

        if (index !== -1) {
          const updated = [...prev];
          updated[index] = newSection;
          return updated;
        }

        return [...prev, newSection];
      });

      return;
    }

    // ---------- OBJECT SECTIONS ----------
    if (
      !section ||
      (!section.title &&
        !section.paragraphs &&
        !section.structuredParagraphs)
    )
      return;

    setMergedSections((prev) => {
      const index = prev.findIndex(
        (s) => s.title?.toUpperCase() === section.title?.toUpperCase()
      );

      if (index !== -1) {
        const updated = [...prev];
        updated[index] = section; // 🔁 replace
        return updated;
      }

      return [...prev, section]; // ➕ add
    });
  };

  const clearAll = () => setMergedSections([]);

  const deleteSection = (index: number) =>
    setMergedSections((prev) => prev.filter((_, i) => i !== index));

  // ✅ DRAG & DROP REORDERING
  const reorderSections = (from: number, to: number) => {
    setMergedSections((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(from, 1);
      updated.splice(to, 0, moved);
      return updated;
    });
  };

  return (
    <MergeContext.Provider
      value={{
        mergedSections,
        addSection,
        clearAll,
        deleteSection,
        reorderSections,
      }}
    >
      {children}
    </MergeContext.Provider>
  );
};

export const useMerge = () => {
  const ctx = useContext(MergeContext);
  if (!ctx) throw new Error("useMerge must be used within MergeProvider");
  return ctx;
};

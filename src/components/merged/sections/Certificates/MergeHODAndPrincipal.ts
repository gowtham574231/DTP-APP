import {
  Paragraph,
} from "docx";
import { SectionData } from "../../../../context/MergeContext";

export const MergeHODAndPrincipal = (section: SectionData,fontfamily: string,): Paragraph[] => {
  
  // If no structured content, return empty
  if (!section.structuredParagraphs) return [];

  // Return exactly what was built in HODandPrincipal.tsx
  return section.structuredParagraphs;
};

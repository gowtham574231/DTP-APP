import { Paragraph } from "docx";
import { SectionData } from "../../../../context/MergeContext";

export const MergeDeclarationByGuide = (
  section: SectionData,
  fontfamily: string
): Paragraph[] => {
  if (section.structuredParagraphs && section.structuredParagraphs.length > 0) {
    return section.structuredParagraphs;
  }
  return [];
};

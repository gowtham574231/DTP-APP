import { Paragraph } from "docx";
import { SectionData } from "../../../../context/MergeContext";

export const MergeCopyright = (
  section: SectionData,
  fontFamily: string
): Paragraph[] => {
  if (section.structuredParagraphs?.length) {
    return section.structuredParagraphs;
  }

  return [];
};

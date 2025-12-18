import {
  Paragraph,
  TextRun,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
} from "docx";
import { SectionData } from "../../../../context/MergeContext";

export const MergeListOfAbbreviations = (
  section: SectionData,
  fontFamily: string
) => {

  // ✅ SAFETY FIX
  const font =
    typeof fontFamily === "string" ? fontFamily : section.fontFamily;

  const bodySize = section.bodySize || 24;
  const lineSpacing = section.lineSpacing || 480;

  const cellPadding = {
    top: 120,
    bottom: 120,
    left: 200,
    right: 200,
  };

  const blocks: any[] = [];

  // TITLE
  if (section.title) {
    blocks.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200, line: lineSpacing },
        children: [
          new TextRun({
            text: section.title.toUpperCase(),
            bold: true,
            font: font,
            size: 28,
          }),
        ],
      })
    );
  }

  if (!section.paragraphs) return blocks;

  const rows = section.paragraphs
    .split("\n")
    .filter((l) => l.trim())
    .map((line) => {
      const [short, ...rest] = line.split(":");
      const full = rest.join(":").trim();

      return new TableRow({
        children: [
          new TableCell({
            margins: cellPadding,
            children: [
              new Paragraph({
                spacing: { line: lineSpacing },
                children: [
                  new TextRun({
                    text: short.trim(),
                    font: font,
                    size: bodySize,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            margins: cellPadding,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { line: lineSpacing },
                children: [
                  new TextRun({
                    text: ":",
                    bold: true,
                    font: font,
                    size: bodySize,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            verticalAlign: "center",
            margins: cellPadding,
            children: [
              new Paragraph({
                spacing: { line: lineSpacing },
                children: [
                  new TextRun({
                    text: full,
                    font: font,
                    size: bodySize,
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    });

  const table = new Table({
    alignment: AlignmentType.CENTER,
    rows,
    width: { size: 50, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
  });

  blocks.push(table);
  return blocks;
};

// src/components/merged/sections/MergeReferences.ts
import { Paragraph, TextRun, AlignmentType } from "docx";

export const MergeReferences = (section: any,fontFamily: string ) => {
  const { title, paragraphs, titleSize, bodySize, lineSpacing } = section;
  const font = fontFamily;
  const lines = paragraphs
    .split(/\r?\n/)
    .map((line: string) => line.trim())
    .filter((line: string) => line !== "");

  const result: Paragraph[] = [];

  // Title
  result.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200, line: lineSpacing * 240 },
      children: [
        new TextRun({
          text: title.toUpperCase(),
          bold: true,
          font,
          size: titleSize * 2,
        }),
      ],
    })
  );

  // Numbered references
  lines.forEach((line: string) => {
    result.push(
      new Paragraph({
        numbering: {
          reference: "ref-numbering",
          level: 0,
        },
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 160, line: lineSpacing * 240 },
        children: [
          new TextRun({
            text: line,
            font,
            size: bodySize * 2,
          }),
        ],
      })
    );
  });

  return result;
};

// src/components/merged/sections/MergeDiscussion.ts
import { Paragraph, TextRun, AlignmentType, LineRuleType } from "docx";

export const MergeDiscussion = (section: any,fontFamily: string) => {
  const font = fontFamily;

  const {
    title,
    paragraphs,
    titleSize,
    bodySize,
    lineSpacing,
  } = section;

  const lines = paragraphs
    .split(/\r?\n\s*\r?\n|[\r\n]+/)
    .filter((p: string) => p.trim() !== "");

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

  // Body
  lines.forEach((p: string) => {
    result.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: {
          before: 0,
          after: 160,
          line: lineSpacing * 240,
          lineRule: LineRuleType.AUTO,
        },
        indent: { firstLine: 720 },
        children: [
          new TextRun({
            text: p.trim(),
            font,
            size: bodySize * 2,
          }),
        ],
      })
    );
  });

  return result;
};

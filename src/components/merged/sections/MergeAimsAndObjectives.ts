import { Paragraph, TextRun, AlignmentType } from "docx";
import { SectionData } from "../../../context/MergeContext";

export const MergeAimsAndObjectives = (section: SectionData, fontFamily: string) => {
  const font = fontFamily;
  const bodySize = section.bodySize || 24;
  const lineSpacing = section.lineSpacing || 480;

  const blocks: Paragraph[] = [];

  // TITLE
  if (section.title) {
    blocks.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160, line: lineSpacing },
        children: [
          new TextRun({
            text: section.title,
            bold: true,
            size: 28,
            font,
          }),
        ],
      })
    );
  }

  if (!section.paragraphs) return blocks;

  section.paragraphs.split("\n").forEach((line) => {
    const t = line.trim();
    if (!t) return;

    // 🔥 FORCE BULLET FOR PRIMARY / SECONDARY OBJECTIVES HEADING
    if (t.toUpperCase().endsWith("OBJECTIVES:")) {
      blocks.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 160, line: lineSpacing },
          indent: { left: 720 },
          children: [
            new TextRun({
              text: t.replace(/^[•●]\s*/, ""), // strip symbol if any
              bold: true,
              size: bodySize,
              font,
            }),
          ],
        })
      );
      return;
    }

    // AIM / OBJECTIVES HEADINGS (NO BULLET)
    if (t === "AIM" || t === "OBJECTIVES") {
      blocks.push(
        new Paragraph({
          alignment: AlignmentType.LEFT,
          spacing: { after: 160, line: lineSpacing },
          children: [
            new TextRun({
              text: t,
              bold: true,
              size: bodySize,
              font,
            }),
          ],
        })
      );
      return;
    }

    // SUB-POINTS → ALWAYS BULLET LEVEL 1
    if (t.startsWith("•") || t.startsWith("●")) {
      blocks.push(
        new Paragraph({
          bullet: { level: 1 },
          alignment: AlignmentType.JUSTIFIED,
          spacing: { after: 160, line: lineSpacing },
          indent: { left: 1080, hanging: 360 },
          children: [
            new TextRun({
              text: t.replace(/^[•●]\s*/, ""),
              size: bodySize,
              font,
            }),
          ],
        })
      );
      return;
    }

    // NORMAL PARAGRAPH
    blocks.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { after: 160, line: lineSpacing },
        indent: { left: 360, firstLine: 500 },
        children: [
          new TextRun({
            text: t,
            size: bodySize,
            font,
          }),
        ],
      })
    );
  });

  return blocks;
};

import {
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  AlignmentType,
  WidthType,
  BorderStyle,
  PageBreak,
  LineRuleType,
} from "docx";

export interface FigureItem {
  number: string;
  caption: string;
  page: string;
  startNumber?: number;
}

/**
 * MergeListOfFigures.ts
 * ---------------------
 * Adds a "List of Figures" section to the merged DOCX.
 * Supports 2.0 line spacing + 8pt gap after each row,
 * and allows figure numbering to start from a custom number.
 */
export const MergeListOfFigures = (
  fontfamily: string,
  figures: FigureItem[],
  startNumber: number = 1
) => {

  // ✅ SAFETY FIX (CORRECT PLACE)
  const font =
    typeof fontfamily === "string" ? fontfamily : "Times New Roman";

  const children: (Paragraph | Table | PageBreak)[] = [];

  // Section title
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160, line: 480 },
      children: [
        new TextRun({
          text: "LIST OF FIGURES",
          bold: true,
          font: font,
          size: 28,
        }),
      ],
    })
  );

  // Handle empty list
  if (!figures || figures.length === 0) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: "No figures available.",
            font: font,
            size: 24,
          }),
        ],
      }),
      new PageBreak()
    );
    return children;
  }

  // Common table formatting
  const borders = {
    top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  };

  const margins = { top: 0, bottom: 0, left: 100, right: 100 };

  const paragraphSpacing = {
    line: 480,
    before: 160,
    lineRule: LineRuleType.AUTO,
  };

  // Header row
  const headerRow = new TableRow({
    children: [
      new TableCell({
        borders,
        margins,
        width: { size: 18, type: WidthType.PERCENTAGE },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: paragraphSpacing,
            children: [
              new TextRun({
                text: "FIGURE NO",
                bold: true,
                font: font,
                size: 24,
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        borders,
        margins,
        width: { size: 60, type: WidthType.PERCENTAGE },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: paragraphSpacing,
            children: [
              new TextRun({
                text: "TITLE",
                bold: true,
                font: font,
                size: 24,
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        borders,
        margins,
        width: { size: 16, type: WidthType.PERCENTAGE },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: paragraphSpacing,
            children: [
              new TextRun({
                text: "PAGE NO",
                bold: true,
                font: font,
                size: 24,
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // Data rows
  const dataRows = figures.map((f, i) =>
    new TableRow({
      children: [
        new TableCell({
          borders,
          margins,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: paragraphSpacing,
              children: [
                new TextRun({
                  text: `${i + startNumber}`,
                  font: font,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          borders,
          margins,
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              spacing: paragraphSpacing,
              children: [
                new TextRun({
                  text: f.caption.replace(/^Figure\s*\d+:?\s*/i, ""),
                  font: font,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          borders,
          margins,
          verticalAlign: "center",
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: paragraphSpacing,
              children: [
                new TextRun({
                  text: f.page || "",
                  font: font,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows],
  });

  children.push(table);
  children.push(new PageBreak());

  return children;
};

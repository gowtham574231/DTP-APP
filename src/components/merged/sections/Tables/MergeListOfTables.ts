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

export interface TableItem {
  number: string;
  title: string;
  page: string;
  startNumber?: number;
  fontFamily?: string;
}

export const MergeListOfTables = (
  tables: TableItem[],
  fontFamily: string,
  startNumber: number = 1
) => {

  // ✅ SAFETY FIX (CRITICAL)
  const font =
    typeof fontFamily === "string" ? fontFamily : "Times New Roman";

  const children: (Paragraph | Table | PageBreak)[] = [];

  // Title
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160, line: 480 },
      children: [
        new TextRun({
          text: "LIST OF TABLES",
          bold: true,
          font: font,
          size: 28,
        }),
      ],
    })
  );

  if (!Array.isArray(tables) || tables.length === 0) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { after: 160 },
        children: [
          new TextRun({
            text: "No tables available.",
            font: font,
            size: 24,
          }),
        ],
      }),
      new PageBreak()
    );
    return children;
  }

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
                text: "TABLE NO",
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

  const dataRows = tables.map((t, i) =>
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
                  text: t.title,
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
              alignment: AlignmentType.CENTER,
              spacing: paragraphSpacing,
              children: [
                new TextRun({
                  text: t.page || "",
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

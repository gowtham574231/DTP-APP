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

export const MergeTableOfContents = (section: SectionData, fontFamily: string) => {
  // Parse stored TOC text back into rows
  const rows = section.paragraphs
    ? section.paragraphs.split("\n").map((line) => {
        return {
          title: line.trim(),
          page: "",
        };
      })
    : [];

  // SAME BORDER USED EVERYWHERE
  const borders = {
    top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
  };

  // HEADER ROW (WITH BORDERS)
  const headerRow = new TableRow({
    children: [
      new TableCell({
        width: { size: 12, type: WidthType.PERCENTAGE },
        margins: { left: 100, right: 100 },
        borders,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160, line: 480 },
            children: [
              new TextRun({
                text: "SI NO",
                bold: true,
                font: fontFamily,
                size: 24,
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: 69, type: WidthType.PERCENTAGE },
        margins: { left: 100, right: 100 },
        borders,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160, line: 480 },
            children: [
              new TextRun({
                text: "CONTENTS",
                bold: true,
                font: fontFamily,
                size: 24,
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: 20, type: WidthType.PERCENTAGE },
        margins: { left: 100, right: 100 },
        borders,
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160, line: 480 },
            children: [
              new TextRun({
                text: "PAGE NO",
                bold: true,
                font: fontFamily,
                size: 24,
              }),
            ],
          }),
        ],
      }),
    ],
  });

  // DATA ROWS (WITH SAME BORDERS)
  const dataRows = rows.map((item, i) => {
    return new TableRow({
      children: [
        new TableCell({
          margins: { left: 100, right: 100 },
          borders,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: `${i + 1}`,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          margins: { left: 100, right: 100 },
          borders,
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: item.title,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          margins: { left: 100, right: 100 },
          borders,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: item.page,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
      ],
    });
  });

  // RETURN TITLE + TABLE
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 160 ,line:480},
      children: [
        new TextRun({
          text: "TABLE OF CONTENTS",
          bold: true,
          font: fontFamily,
          size: 28,
        }),
      ],
    }),
    new Table({
      width: { size: 90, type: WidthType.PERCENTAGE },
      indent: { size: 360, type: WidthType.DXA },
      rows: [headerRow, ...dataRows],
    }),
  ];
};

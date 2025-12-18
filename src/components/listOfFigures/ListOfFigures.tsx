import React, { useState } from "react";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  AlignmentType,
  WidthType,
  BorderStyle,
} from "docx";
import { saveAs } from "file-saver";
import { useMerge } from "../../context/MergeContext"; // ✅ adjust path if your folder differs
import { useNavigate } from "react-router-dom";
import { useFont } from "../../context/FontContext"; // ✅ import font context

interface FigureItem {
  number: string;
  caption: string;
  page: string;
}

interface ListOfFiguresProps {
  figures: FigureItem[];
}

const ListOfFigures: React.FC<ListOfFiguresProps> = ({ figures }) => {
  const { fontFamily } = useFont(); // ✅ get fontFamily from context
  const Navigate = useNavigate();
  const { addSection } = useMerge();
  const [startNumber, setStartNumber] = useState<number>(1); // ✅ new input field state

  /** ✅ Add this List of Figures section to global mergedSections */
  const handleAddToMerge = () => {
    if (!figures || figures.length === 0) {
      alert("No figures to merge.");
      return;
    }

    const updatedFigures = figures.map((f, i) => ({
      ...f,
      number: String(startNumber + i),
    }));

    addSection({
      title: "List of Figures",
      figures: updatedFigures,
      startNumber, // ✅ now passing start number for merge
    });

    Navigate("/merged");
  };

  /** ✅ Export only this section as standalone DOCX */
  const handleDownloadWord = async () => {
    if (!figures || figures.length === 0) {
      alert("No figures to export.");
      return;
    }

    // --- Header row ---
    const headerRow = new TableRow({
      children: [
        new TableCell({
          width: { size: 20, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: "FIGURE NO",
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 60, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: "TITLE",
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          width: { size: 16, type: WidthType.PERCENTAGE },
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

    // --- Data rows ---
    const borders = {
      top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
      left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
      right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
    };

    const dataRows = figures.map((f, i) =>
      new TableRow({
        children: [
          new TableCell({
            borders,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: `${startNumber + i}`, // ✅ uses input value
                    font: fontFamily,
                    size: 24,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            borders,
            margins:{ left: 100, right: 100 },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: f.caption.replace(/^Figure\s*\d+:?\s*/i, ""),
                    font: fontFamily,
                    size: 24,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            borders,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: f.page || "",
                    font: fontFamily,
                    size: 24,
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );

    // --- Create the Word Document ---
    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: {
                top: 1440,
                right: 1440,
                bottom: 1440,
                left: 2160, // 3.81 cm
              },
            },
          },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: "LIST OF FIGURES",
                  bold: true,
                  font: fontFamily,
                  size: 28,
                }),
              ],
            }),
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              rows: [headerRow, ...dataRows],
            }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "List_of_Figures.docx");
  };

  return (
    <div className="p-6 font-[Times_New_Roman]">
      <h2 className="text-2xl font-semibold mb-4 uppercase text-center">
        List of Figures
      </h2>

      {/* ✅ Input field for custom start number */}
      <div className="flex justify-center items-center gap-3 mb-6">
        <label className="font-semibold text-lg text-gray-800">
          Start Figure Number From:
        </label>
        <input
          type="number"
          min="1"
          value={startNumber}
          onChange={(e) => setStartNumber(Number(e.target.value))}
          className="border border-gray-400 rounded-md px-3 py-2 w-28 text-center text-gray-900 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      <table className="w-full border border-gray-400 border-collapse mb-6">
        <thead className="bg-gray-200">
          <tr>
            <th className="border border-gray-400 px-3 py-2 text-center">
              FIGURE NO
            </th>
            <th className="border border-gray-400 px-3 py-2 text-center">
              TITLE
            </th>
            <th className="border border-gray-400 px-3 py-2 text-center">
              PAGE NO
            </th>
          </tr>
        </thead>
        <tbody>
          {figures.length > 0 ? (
            figures.map((f, i) => (
              <tr key={i}>
                <td className="border border-gray-400 px-3 py-2 text-center">
                  {startNumber + i}
                </td>
                <td className="border border-gray-400 px-3 py-2">
                  {f.caption.replace(/^Figure\s*\d+:?\s*/i, "")}
                </td>
                <td className="border border-gray-400 px-3 py-2 text-center">
                  {f.page}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="text-center border border-gray-400 py-3 text-gray-600"
              >
                No figures found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleDownloadWord}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-all"
        >
          Download Word
        </button>

        <button
          onClick={handleAddToMerge}
          className="px-6 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition-all"
        >
          Add to Merge
        </button>
      </div>
    </div>
  );
};

export default ListOfFigures;

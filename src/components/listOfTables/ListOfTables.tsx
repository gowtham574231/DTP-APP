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
import { useMerge } from "../../context/MergeContext";
import { useFont } from "../../context/FontContext";
import { useNavigate } from "react-router-dom";

interface TableItem {
  number: string;
  title: string;
  page: string;
}

interface ListOfTablesProps {
  tables: TableItem[];
}

const ListOfTables: React.FC<ListOfTablesProps> = ({ tables }) => {
  const navigate=useNavigate();
  const { fontFamily } = useFont(); // ✅ get fontFamily from context
  const { addSection } = useMerge();
  const [startNumber, setStartNumber] = useState<number>(1); // ✅ added input field state

  /** ✅ Add List of Tables section to merge */
  const handleAddToMerge = () => {
    if (!tables || tables.length === 0) {
      alert("No tables to merge.");
      return;
    }

    const updatedTables = tables.map((t, i) => ({
      ...t,
      number: String(startNumber + i),
    }));

    addSection({
      title: "List of Tables",
      tables: updatedTables,
      startNumber, // ✅ pass start number too
    });

    navigate("/merged");
  };

  /** ✅ Download as Word file */
  const handleDownloadWord = async () => {
    if (!tables || tables.length === 0) {
      alert("No tables to export.");
      return;
    }

    // Header row
    const headerRow = new TableRow({
      children: [
        new TableCell({
          margins: { top: 0, bottom: 0, left: 100, right: 100 },
          width: { size: 20, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, line: 480 },
              children: [
                new TextRun({
                  text: "TABLE NO",
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        }),
        new TableCell({
          margins: { top: 0, bottom: 0, left: 100, right: 100 },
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
          margins: { top: 0, bottom: 0, left: 100, right: 100 },
          width: { size: 20, type: WidthType.PERCENTAGE },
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

    const dataRows = tables.map((t, i) =>
      new TableRow({
        children: [
          new TableCell({
            margins: { top: 0, bottom: 0, left: 100, right: 100 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: `${startNumber + i}`, // ✅ uses the input field value
                    font: fontFamily,
                    size: 24,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            margins: { top: 0, bottom: 0, left: 100, right: 100 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.LEFT,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: t.title,
                    font: fontFamily,
                    size: 24,
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            margins: { top: 0, bottom: 0, left: 100, right: 100 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              left: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
              right: { style: BorderStyle.SINGLE, size: 4, color: "000000" },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 160, line: 480 },
                children: [
                  new TextRun({
                    text: t.page || "",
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

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              margin: {
                top: 1440,
                right: 1440,
                bottom: 1440,
                left: 2160,
              },
            },
          },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 160, after: 400 },
              children: [
                new TextRun({
                  text: "LIST OF TABLES",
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
    saveAs(blob, "List_of_Tables.docx");
  };

  return (
    <div className="p-6 font-[Times_New_Roman]">
      <h2 className="text-2xl font-semibold mb-4 uppercase text-center">
        List of Tables
      </h2>

      {/* ✅ Input field for starting number */}
      <div className="flex justify-center items-center gap-3 mb-6">
        <label className="font-semibold text-lg text-gray-800">
          Start Table Number From:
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
              TABLE NO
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
          {tables.length > 0 ? (
            tables.map((t, i) => (
              <tr key={i}>
                <td className="border border-gray-400 px-3 py-2 text-center">
                  {startNumber + i}
                </td>
                <td className="border border-gray-400 px-3 py-2">{t.title}</td>
                <td className="border border-gray-400 px-3 py-2 text-center">
                  {t.page}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={3}
                className="text-center border border-gray-400 py-3 text-gray-600"
              >
                No tables found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {tables.length > 0 && (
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
      )}
    </div>
  );
};

export default ListOfTables;

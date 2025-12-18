import React, { useState, useEffect } from "react";
import { saveAs } from "file-saver";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
} from "docx";
import { useMerge } from "../../context/MergeContext";
import { useNavigate } from "react-router-dom";
import { useFont } from "../../context/FontContext";


const ListOfAbbreviations = () => {
  const { fontFamily } = useFont();
  const navigate = useNavigate();
  const { addSection } = useMerge();

  const [input, setInput] = useState("");
  const [tableData, setTableData] = useState<
    { short: string; full: string }[]
  >([]);
  const [totalCount, setTotalCount] = useState(0);
  const [parsedCount, setParsedCount] = useState(0);

  // 🔁 AUTO PARSE ON INPUT
  useEffect(() => {
    const lines = input
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    // TOTAL = visually meaningful abbreviation lines
    const totalAbbr = lines.filter(
      (line) => line.split(/\s+/).length >= 2
    );
    setTotalCount(totalAbbr.length);

    const parsed = totalAbbr
      .map((line) => {
        const cleaned = line.replace(
          /^[-•*\u2022\s0-9.()]+/,
          ""
        );

        // Try strong separators
        let parts = cleaned
          .split(/[:=-]|\t|\s{2,}/)
          .map((p) => p.trim());

        // 🔹 Auto-gap fallback (single space)
        if (parts.length < 2 && cleaned.includes(" ")) {
          const firstSpace = cleaned.indexOf(" ");
          parts = [
            cleaned.slice(0, firstSpace),
            cleaned.slice(firstSpace + 1),
          ];
        }

        if (parts.length < 2) return null;

        return {
          short: parts[0],
          full: parts.slice(1).join(" "),
        };
      })
      .filter(Boolean) as { short: string; full: string }[];

    const sorted = parsed.sort((a, b) =>
      a.short.localeCompare(b.short)
    );

    setTableData(sorted);
    setParsedCount(sorted.length);
  }, [input]);

  // 📄 GENERATE STANDALONE WORD
  const generateWord = async () => {
    const cellPadding = { left: 150, right: 150 };

    const rows = tableData.map(
      (item) =>
        new TableRow({
          children: [
            new TableCell({
              margins: cellPadding,
              children: [
                new Paragraph({
                  spacing: { line: 480 },
                  children: [
                    new TextRun({
                      text: item.short.toUpperCase(),
                      font:fontFamily,
                      size: 24,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              margins: cellPadding,
              children: [
                new Paragraph({
                  spacing: { line: 480 },
                  children: [
                    new TextRun({
                      text: ":",
                      font: fontFamily,
                      size: 24,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              margins: cellPadding,
              children: [
                new Paragraph({
                  spacing: { line: 480 },
                  children: [
                    new TextRun({
                      text: item.full.toUpperCase(),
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

    const table = new Table({
      rows,
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: {
        top: { style: BorderStyle.NONE },
        bottom: { style: BorderStyle.NONE },
        left: { style: BorderStyle.NONE },
        right: { style: BorderStyle.NONE },
        insideHorizontal: { style: BorderStyle.NONE },
        insideVertical: { style: BorderStyle.NONE },
      },
    });

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 200, line: 480 },
              children: [
                new TextRun({
                  text: "LIST OF ABBREVIATIONS",
                  bold: true,
                  font: fontFamily,
                  size: 28,
                }),
              ],
            }),
            table,
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "List_of_Abbreviations.docx");
  };

  // 🔗 MERGE INTO FINAL DOCUMENT
  const handleMerge = () => {
    if (tableData.length === 0) return;

    const content = tableData
      .map((item) => `${item.short} : ${item.full}`)
      .join("\n");

    addSection({
      title: "LIST OF ABBREVIATIONS",
      paragraphs: content,
      fontFamily: fontFamily,
      bodySize: 24,
      lineSpacing: 480,
      
    });
    navigate("/merged");

  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-2">
        List of Abbreviations
      </h2>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full h-40 p-2 border rounded mb-2 font-mono text-sm"
        placeholder="Paste abbreviations here"
      />

      <p className="text-lg font-semibold text-gray-800 mb-3">
        Total: <span className="font-bold">{totalCount}</span>{" "}
        | Parsed: <span className="font-bold">{parsedCount}</span>
      </p>

      <div className="flex space-x-3 mb-4">
        <button
          onClick={generateWord}
          disabled={parsedCount === 0}
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          Generate Word
        </button>

        <button
          onClick={handleMerge}
          disabled={parsedCount === 0}
          className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 disabled:bg-gray-400"
        >
          Merge
        </button>
      </div>

      {tableData.length > 0 && (
        <div className="border rounded p-3 bg-gray-50">
          <table className="w-full text-sm">
            <tbody>
              {tableData.map((item, i) => (
                <tr key={i}>
                  <td className="p-1">{item.short}</td>
                  <td className="p-1">:</td>
                  <td className="p-1">{item.full}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ListOfAbbreviations;

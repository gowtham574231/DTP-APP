import React from "react";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  UnderlineType,
  TabStopType,
  TabStopPosition,
} from "docx";
import { useCertificate } from "../../../context/CertificateContext";
import { useMerge } from "../../../context/MergeContext";
import { useFont } from "../../../context/FontContext";

// Smart Title Case
const toSmartTitleCase = (str: string) => {
  const lowerWords = ["of", "and", "in", "on", "at", "for", "to", "by"];
  return str
    .toLowerCase()
    .split(" ")
    .map((word, index) =>
      index === 0 || !lowerWords.includes(word)
        ? word.charAt(0).toUpperCase() + word.slice(1)
        : word
    )
    .join(" ");
};

// Uppercase helper
const toUpper = (str: string) => (str ? str.toUpperCase() : "");

const Copyright: React.FC = () => {
  const { fontFamily } = useFont();
  const {
    candidateName,
    institutionName,
    setInstitutionName,
    place,
    date,
    setDate,
  } = useCertificate();

  const navigate = useNavigate();
  const { addSection } = useMerge();

  // Generate Word
  const generateWord = async () => {
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { line: 480, after: 300 },
              children: [
                new TextRun({
                  text: "COPYRIGHT",
                  bold: true,
                  underline: { type: UnderlineType.SINGLE },
                  font: fontFamily,
                  size: 28,
                }),
              ],
            }),

            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { line: 480, after: 400 },
              children: [
                new TextRun({
                  text: "Declaration by the Candidate",
                  bold: true,
                  font: fontFamily,
                  size: 28,
                }),
              ],
            }),

            new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              spacing: { line: 480 },
              children: [
                new TextRun({ text: "I, ", font: fontFamily, size: 24 }),
                new TextRun({
                  text: toUpper(candidateName) || "NAME OF THE CANDIDATE",
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({ text: " of ", font: fontFamily, size: 24 }),
                new TextRun({
                  text:
                    institutionName?.trim()
                      ? toSmartTitleCase(institutionName)
                      : "Name of the Institution",
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text:
                    ", hereby declare that the Rajiv Gandhi University of Health Sciences, Karnataka shall have the perpetual rights to preserve, use and disseminate this dissertation / thesis in print or electronic format for academic / research purpose.",
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),

            new Paragraph({ text: "", spacing: { line: 480 } }),
            new Paragraph({ text: "", spacing: { line: 480 } }),
            new Paragraph({ text: "", spacing: { line: 480 } }),
            new Paragraph({ text: "", spacing: { line: 480 } }),

            new Paragraph({
              tabStops: [
                { type: TabStopType.RIGHT, position: TabStopPosition.MAX },
              ],
              spacing: { line: 480 },
              children: [
                new TextRun({
                  text: `Date: ${date || ""}`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text: `\tSignature of the Candidate`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),

            new Paragraph({
              tabStops: [
                { type: TabStopType.RIGHT, position: TabStopPosition.MAX },
              ],
              spacing: { line: 480 },
              children: [
                new TextRun({
                  text: `Place: ${toSmartTitleCase(place) || ""}`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text: `\t${toUpper(candidateName) || "NAME"}`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),

            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { line: 480, before: 600 },
              children: [
                new TextRun({
                  text: "© Rajiv Gandhi University of Health Sciences, Karnataka",
                  font: fontFamily,
                  bold: true,
                  size: 24,
                }),
              ],
            }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Copyright.docx");
  };

  // ✅ FIXED MERGE (STRUCTURED PARAGRAPHS)
  const mergeAndGo = () => {
    addSection({
      title: "COPYRIGHT",
      structuredParagraphs: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 480, after: 300 },
          children: [
            new TextRun({
              text: "COPYRIGHT",
              bold: true,
              underline: { type: UnderlineType.SINGLE },
              font: fontFamily,
              size: 28,
            }),
          ],
        }),

        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 480, after: 400 },
          children: [
            new TextRun({
              text: "Declaration by the Candidate",
              bold: true,
              font: fontFamily,
              size: 28,
            }),
          ],
        }),

        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { line: 480 },
          children: [
            new TextRun({ text: "I, ", font: fontFamily, size: 24 }),
            new TextRun({
              text: toUpper(candidateName) || "NAME OF THE CANDIDATE",
              bold: true,
              font: fontFamily,
              size: 24,
            }),
            new TextRun({ text: " of ", font: fontFamily, size: 24 }),
            new TextRun({
              text:
                institutionName?.trim()
                  ? toSmartTitleCase(institutionName)
                  : "Name of the Institution",
              bold: true,
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text:
                ", hereby declare that the Rajiv Gandhi University of Health Sciences, Karnataka shall have the perpetual rights to preserve, use and disseminate this dissertation / thesis in print or electronic format for academic / research purpose.",
              font: fontFamily,
              size: 24,
            }),
          ],
        }),

        new Paragraph({ text: "", spacing: { line: 480 } }),
        new Paragraph({ text: "", spacing: { line: 480 } }),
        new Paragraph({ text: "", spacing: { line: 480 } }),
        new Paragraph({ text: "", spacing: { line: 480 } }),

        new Paragraph({
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
          spacing: { line: 480 },
          children: [
            new TextRun({
              text: `Date: ${date || ""}`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text: `\tSignature of the Candidate`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
          ],
        }),

        new Paragraph({
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
          spacing: { line: 480 },
          children: [
            new TextRun({
              text: `Place: ${toSmartTitleCase(place) || ""}`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text: `\t${toUpper(candidateName) || "NAME"}`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
          ],
        }),

        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 480, before: 600 },
          children: [
            new TextRun({
              text: "© Rajiv Gandhi University of Health Sciences, Karnataka",
              bold: true,
              font: fontFamily,
              size: 24,
            }),
          ],
        }),
      ],
    });

    navigate("/merged");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Copyright Declaration
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Institution Name"
          value={institutionName}
          onChange={(e) =>
            setInstitutionName(toSmartTitleCase(e.target.value))
          }
        />
        <input
          className="border p-2 rounded"
          placeholder="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="flex gap-4">
        <button
          onClick={generateWord}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Generate Word
        </button>

        <button
          onClick={mergeAndGo}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Merge
        </button>
      </div>

      {/* Preview (unchanged) */}
      <div className="mt-8 border-t pt-4 font-[Times_New_Roman] text-[12pt] text-black leading-relaxed">
        <h3 className="text-center font-bold underline mb-2 text-[14pt]">
          COPYRIGHT
        </h3>
        <h4 className="text-center font-bold mb-4 text-[13pt]">
          Declaration by the Candidate
        </h4>

        <p className="text-justify">
          I,{" "}
          <span className="font-bold uppercase">
            {candidateName || "Name of the Candidate"}
          </span>{" "}
          of{" "}
          <span className="font-bold">
            {toSmartTitleCase(institutionName) || "Name of the Institution"}
          </span>
          , hereby declare that the Rajiv Gandhi University of Health Sciences,
          Karnataka shall have the perpetual rights to preserve, use and
          disseminate this dissertation / thesis in print or electronic format
          for academic / research purpose.
        </p>

        <div className="mt-8 flex justify-between font-bold text-[12pt]">
          <div>
            <p>Date: {date}</p>
            <p>Place: {toSmartTitleCase(place)}</p>
          </div>
          <div className="text-right">
            <p>Signature of the Candidate</p>
            <p className="uppercase">{candidateName || "NAME"}</p>
          </div>
        </div>

        <p className="text-center mt-12 font-bold text-[11pt]">
          © Rajiv Gandhi University of Health Sciences, Karnataka
        </p>
      </div>
    </div>
  );
};

export default Copyright;

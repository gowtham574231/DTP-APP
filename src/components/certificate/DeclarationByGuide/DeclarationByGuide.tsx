import React, { useState } from "react";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import { useMerge } from "../../../context/MergeContext";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  TabStopType,
  TabStopPosition,
  UnderlineType,
} from "docx";
import { useCertificate } from "../../../context/CertificateContext";
import { useFont } from "../../../context/FontContext";
// Helpers
const toUpper = (str: string) => (str ? str.toUpperCase() : "");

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

const DeclarationByGuide = () => {
  const { fontFamily } = useFont();
  const {
    title,
    candidateName,
    guideName,
    guideDesignation,
    place,
  } = useCertificate();

  const [degreeName, setDegreeName] = useState("");
  const [department, setDepartment] = useState("Department of ");
  const [date, setDate] = useState("");

  const navigate = useNavigate();
  const { addSection } = useMerge();

  /* ---------------- GENERATE WORD ---------------- */
  const generateWord = async () => {
    const doc = new Document({
      sections: [
        {
          children: buildParagraphs(),
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Certificate_by_Guide.docx");
  };

  /* ---------------- MERGE ---------------- */
  const mergeAndGo = () => {
    addSection({
      title: "DECLARATION BY THE GUIDE",
      structuredParagraphs: buildParagraphs(),
    });

    navigate("/merged");
  };

  /* ---------------- SHARED BUILDER ---------------- */
  const buildParagraphs = (): Paragraph[] => {
    const placeFormatted = toSmartTitleCase(place || "");
    const designationFormatted = toSmartTitleCase(guideDesignation || "");
    const departmentFormatted = toSmartTitleCase(department);
    const degreeFormatted = toSmartTitleCase(degreeName || "Degree Name");

    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { line: 480, after: 300 },
        children: [
          new TextRun({
            text: "CERTIFICATE",
            bold: true,
            underline: { type: UnderlineType.SINGLE },
            font: fontFamily,
            size: 28,
          }),
        ],
      }),

      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: "This is to certify that the dissertation entitled ",
            font:" Times New Roman",
            size: 24,
          }),
          new TextRun({
            text: `"${toUpper(title)}" `,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: "is a bonafide research work done by ",
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: toUpper(candidateName),
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text:
              " in partial fulfillment of the requirement for the degree of ",
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: degreeFormatted,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({ text: ".", font: fontFamily, size: 24 }),
        ],
      }),

      new Paragraph({ text: "", spacing: { line: 480 } }),
      new Paragraph({ text: "", spacing: { line: 480 } }),
      new Paragraph({ text: "", spacing: { line: 480 } }),

      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: `Date: ${date}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: "\tSignature of the Guide",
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
            text: `Place: ${placeFormatted}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `\t${toUpper(guideName)}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: `${designationFormatted},`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: departmentFormatted,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),
    ];
  };

  /* ---------------- UI + PREVIEW ---------------- */
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Certificate by the Guide</h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Degree Name"
          value={degreeName}
          onChange={(e) => setDegreeName(toSmartTitleCase(e.target.value))}
        />
        <input
          className="border p-2 rounded"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(toSmartTitleCase(e.target.value))}
        />
        <input
          className="border p-2 rounded"
          placeholder="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="flex gap-4 mb-6">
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

      {/* PREVIEW */}
      <div className="mt-6 border-t pt-4 font-[Times_New_Roman] text-[12pt] leading-relaxed text-black">
        <h3 className="text-center font-bold underline text-[14pt] mb-2">
          CERTIFICATE
        </h3>

        <p className="text-justify">
          This is to certify that the dissertation entitled{" "}
          <span className="font-bold uppercase">"{title || ""}"</span> is a
          bonafide research work done by{" "}
          <span className="font-bold uppercase">
            {candidateName || "Name of the Candidate"}
          </span>{" "}
          in partial fulfillment of the requirement for the degree of{" "}
          <span className="font-bold">
            {toSmartTitleCase(degreeName) || "Degree Name"}
          </span>.
        </p>

        <div className="mt-8 grid grid-cols-2 text-[12pt] font-bold">
          <div>
            <p>Date: {date}</p>
            <p>Place: {toSmartTitleCase(place)}</p>
          </div>
          <div className="text-right">
            <p>Signature of the Guide</p>
            <p className="uppercase">{guideName || "Name"}</p>
            <p>{toSmartTitleCase(guideDesignation)},</p>
            <p>{toSmartTitleCase(department)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeclarationByGuide;

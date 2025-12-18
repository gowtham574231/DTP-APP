import React, { useState } from "react";
import { saveAs } from "file-saver";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  UnderlineType,
  TabStopType,
} from "docx";
import { useCertificate } from "../../../context/CertificateContext";
import { useMerge } from "../../../context/MergeContext";
import { useNavigate } from "react-router-dom";
import { useFont } from "../../../context/FontContext";

// Helper functions
const toTitleCase = (str: string) =>
  str
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const toUpper = (str: string) => (str ? str.toUpperCase() : "");

const HODandPrincipal = () => {
  const {
    title,
    candidateName,
    guideName,
    guideDesignation,
    place,
  } = useCertificate();

  const { addSection } = useMerge(); // ✅ moved inside component
  const { fontFamily } = useFont();
  const [hodName, setHodName] = useState("");
  const [principalName, setPrincipalName] = useState("");
  const [hodDate, setHodDate] = useState("");
  const [principalDate, setPrincipalDate] = useState("");

  // ✅ builder for merge
  const buildHODPrincipalSection = (): Paragraph[] => {
    const placeFormatted = place ? toTitleCase(place) : "";

    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { line: 480, after: 300 },
        children: [
          new TextRun({
            text:
              "ENDORSEMENT BY THE HOD, PRINCIPAL / HEAD OF THE INSTITUTION",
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
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `"${toUpper(title) || ""}"`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: " is a bonafide research work done by ",
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: toUpper(candidateName) || "NAME OF THE CANDIDATE",
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: " under the guidance of ",
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `${toUpper(guideName) || "NAME"}, ${
              guideDesignation || "Designation of the Guide"
            }.`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({ text: "", spacing: { line: 480 } }),
      new Paragraph({ text: "", spacing: { line: 480 } }),

      new Paragraph({
        tabStops: [{ type: TabStopType.LEFT, position: 4500 }],
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: "Seal & Signature of the HOD",
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: "\tSeal & Signature of the Principal",
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({
        tabStops: [{ type: TabStopType.LEFT, position: 4500 }],
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: toUpper(hodName) || "NAME",
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `\t${toUpper(principalName) || "NAME"}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({
        tabStops: [{ type: TabStopType.LEFT, position: 4500 }],
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: `Date: ${hodDate || ""}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `\tDate: ${principalDate || ""}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),

      new Paragraph({
        tabStops: [{ type: TabStopType.LEFT, position: 4500 }],
        spacing: { line: 480 },
        children: [
          new TextRun({
            text: `Place: ${placeFormatted}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
          new TextRun({
            text: `\tPlace: ${placeFormatted}`,
            bold: true,
            font: fontFamily,
            size: 24,
          }),
        ],
      }),
    ];
  };

  const navigate=useNavigate();
  
  // ✅ existing Generate Word (unchanged)
  const generateWord = async () => {
    const doc = new Document({
      sections: [{ children: buildHODPrincipalSection() }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Endorsement_HOD_Principal.docx");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        Endorsement by HOD & Principal
      </h2>

      {/* Inputs */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          className="border p-2 rounded uppercase"
          placeholder="HOD Name"
          value={hodName}
          onChange={(e) => setHodName(toUpper(e.target.value))}
        />
        <input
          className="border p-2 rounded uppercase"
          placeholder="Principal Name"
          value={principalName}
          onChange={(e) => setPrincipalName(toUpper(e.target.value))}
        />
        <input
          className="border p-2 rounded"
          placeholder="HOD Date"
          value={hodDate}
          onChange={(e) => setHodDate(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Principal Date"
          value={principalDate}
          onChange={(e) => setPrincipalDate(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={generateWord}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Generate Word
        </button>

        <button
          type="button"
          onClick={() =>{
            addSection({
              title: "ENDORSEMENT BY HOD & PRINCIPAL",
              structuredParagraphs: buildHODPrincipalSection(),
            });
            navigate('/merged');
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Merge
        </button>
      </div>

      <div className="border-t pt-4 font-[Times_New_Roman] text-[12pt] text-black leading-relaxed">
        <h3 className="text-center font-bold underline text-[14pt] mb-2">
          ENDORSEMENT BY THE HOD, PRINCIPAL / HEAD OF THE INSTITUTION
        </h3>

        <p className="text-justify">
          This is to certify that the dissertation entitled{" "}
          <span className="font-bold uppercase">"{title || ""}"</span> is a
          bonafide research work done by{" "}
          <span className="font-bold uppercase">
            {candidateName || "NAME OF THE CANDIDATE"}
          </span>{" "}
          under the guidance of{" "}
          <span className="font-bold uppercase">
            {guideName || "NAME"}, {guideDesignation || "Designation of the Guide"}.
          </span>
        </p>

        <div className="mt-10 grid grid-cols-2 text-[12pt] font-bold">
          <div>
            <p>Seal & Signature of the HOD</p>
            <p className="uppercase">{hodName || "NAME"}</p>
            <p>Date: {hodDate}</p>
            <p>Place: {toTitleCase(place)}</p>
          </div>
          <div className="text-right">
            <p>Seal & Signature of the Principal</p>
            <p className="uppercase">{principalName || "NAME"}</p>
            <p>Date: {principalDate}</p>
            <p>Place: {toTitleCase(place)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HODandPrincipal;

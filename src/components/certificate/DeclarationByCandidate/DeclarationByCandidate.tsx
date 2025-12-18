import React from "react";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  TabStopType,
  TabStopPosition,
} from "docx";
import { useCertificate } from "../../../context/CertificateContext";
import { useMerge } from "../../../context/MergeContext";
import { useFont } from "../../../context/FontContext";

// Helper functions
const toTitleCase = (str: string) =>
  str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

const toUpper = (str: string) => (str ? str.toUpperCase() : "");
// Keeps blank lines visible
const makeVisibleBlank = (fontFamily: string) =>
  new Paragraph({
    alignment: AlignmentType.LEFT,
    spacing: { line: 480 },
    children: [
      new TextRun({
        text: ".",
        color: "FFFFFF",
        font: fontFamily,
        size: 24,
      }),
    ],
  });

const DeclarationByCandidate: React.FC = () => {
  const { fontFamily } = useFont();
  const {
    title,
    setTitle,
    candidateName,
    setCandidateName,
    guideName,
    setGuideName,
    guideDesignation,
    setGuideDesignation,
    place,
    setPlace,
    date,
    setDate,
  } = useCertificate();

  const navigate = useNavigate();
  const { addSection } = useMerge();

  // Generate standalone Word
  const generateWord = async () => {
    const designationFormatted = guideDesignation
      ? toTitleCase(guideDesignation)
      : "";
    const placeFormatted = place ? toTitleCase(place) : "";

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { line: 480, after: 300 },
              children: [
                new TextRun({
                  text: "DECLARATION BY THE CANDIDATE",
                  bold: true,
                  underline: {},
                  font: fontFamily,
                  size: 28,
                }),
              ],
            }),

            new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              indent: { firstLine: 720 },
              spacing: { line: 480 },
              children: [
                new TextRun({
                  text: "I hereby declare that this dissertation/thesis entitled ",
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text: `"${toUpper(title)}"`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text:
                    " is a bonafide and genuine research work carried out by me under the guidance of ",
                  font: fontFamily,
                  size: 24,
                }),
                new TextRun({
                  text: `${toUpper(guideName)}${
                    guideDesignation ? `, ${designationFormatted}.` : "."
                  }`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),

            makeVisibleBlank(fontFamily),
            makeVisibleBlank(fontFamily),
            makeVisibleBlank(fontFamily),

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
                  text: "\tSignature of the Candidate",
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
                  text: `\t${toUpper(candidateName) || "NAME"}`,
                  bold: true,
                  font: fontFamily,
                  size: 24,
                }),
              ],
            }),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Declaration_by_the_Candidate.docx");
  };

  // Merge + navigate
  const mergeAndGo = () => {
    const designationFormatted = guideDesignation
      ? toTitleCase(guideDesignation)
      : "";
    const placeFormatted = place ? toTitleCase(place) : "";

    addSection({
      title: "DECLARATION BY THE CANDIDATE",
      structuredParagraphs: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { line: 480, after: 300 },
          children: [
            new TextRun({
              text: "DECLARATION BY THE CANDIDATE",
              bold: true,
              underline: {},
              font: fontFamily,
              size: 28,
            }),
          ],
        }),

        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: 720 },
          spacing: { line: 480 },
          children: [
            new TextRun({
              text: "I hereby declare that this dissertation/thesis entitled ",
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text: `"${toUpper(title)}"`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text:
                " is a bonafide and genuine research work carried out by me under the guidance of ",
              font: fontFamily,
              size: 24,
            }),
            new TextRun({
              text: `${toUpper(guideName)}${
                guideDesignation ? `, ${designationFormatted}.` : "."
              }`,
              bold: true,
              font: fontFamily,
              size: 24,
            }),
          ],
        }),

        makeVisibleBlank(fontFamily),
        makeVisibleBlank(fontFamily),
        makeVisibleBlank(fontFamily),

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
              text: "\tSignature of the Candidate",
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
              text: `\t${toUpper(candidateName) || "NAME"}`,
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
        Declaration by the Candidate
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Thesis Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Candidate Name"
          value={candidateName}
          onChange={(e) => setCandidateName(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Guide Name"
          value={guideName}
          onChange={(e) => setGuideName(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={guideDesignation}
          onChange={(e) => setGuideDesignation(e.target.value)}
        >
          <option value="">Select Guide Designation</option>
          <option value="Professor">Professor</option>
          <option value="Assistant Professor">Assistant Professor</option>
        </select>
        <input
          className="border p-2 rounded"
          placeholder="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Place"
          value={place}
          onChange={(e) => setPlace(toTitleCase(e.target.value))}
        />
      </div>

      <div className="flex space-x-2 mb-4">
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

      {/* Live Preview */}
      <div className="mt-6 border-t pt-4 font-[Times_New_Roman] text-[12pt] leading-relaxed">
        <h3 className="text-center font-bold underline text-[14pt] mb-2">
          DECLARATION BY THE CANDIDATE
        </h3>

        <p className="text-justify">
          I hereby declare that this dissertation/thesis entitled{" "}
          <span className="font-bold uppercase">"{title || ""}"</span> is a bonafide
          and genuine research work carried out by me under the guidance of{" "}
          <span className="font-bold uppercase">{guideName || ""}</span>
          {guideDesignation && (
            <span className="font-bold">
              , {toTitleCase(guideDesignation)}.
            </span>
          )}
        </p>

        <div className="h-16" />

        <div className="mt-8 grid grid-cols-2 text-[12pt] font-bold">
          <div>
            <p>Date: {date}</p>
            <p>Place: {toTitleCase(place)}</p>
          </div>
          <div className="text-right">
            <p>Signature of the Candidate</p>
            <p className="uppercase">{candidateName || "NAME"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeclarationByCandidate;

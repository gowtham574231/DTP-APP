import React, { useState } from "react";
import { Document, Packer, Paragraph, TextRun, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import Aim from "./aim";
import Objectives from "./Objectives";
import { useMerge } from "../../context/MergeContext";
import { useFont } from "../../context/FontContext";

const AimsAndObjectives: React.FC = () => {
  
  const { fontFamily } = useFont();
  const [aim, setAim] = useState("");
  const [objectives, setObjectives] = useState({
    objectivesIntro: "",
    primaryObjectives: [] as string[],
    secondaryObjectives: [] as string[],
  });

  // ✅ merge hook
  const { addSection } = useMerge();
  const navigate = useNavigate();


  const handleAimChange = (data: { aim: string }) => setAim(data.aim);
  const handleObjectivesChange = (data: typeof objectives) =>
    setObjectives(data);

  // ✅ ADD TO MERGE (uses paragraphs as required by MergeContext)
  const handleAddToMerge = () => {
    const mergedText = `
AIM
${aim}

OBJECTIVES
${objectives.objectivesIntro}

• Primary Objectives:
${objectives.primaryObjectives.map((o) => `• ${o}`).join("\n")}

• Secondary Objectives:
${objectives.secondaryObjectives.map((o) => `• ${o}`).join("\n")}
`.trim();


    addSection({
      title: "AIMS AND OBJECTIVES",
      paragraphs: mergedText,
    });
    navigate("/merged");
  };

  const generateDocx = async () => {
    const doubleSpacing = 480;
    const font = fontFamily;

    const children: Paragraph[] = [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { line: doubleSpacing, after: 160 },
        children: [
          new TextRun({
            text: "AIMS AND OBJECTIVES",
            bold: true,
            size: 28,
            font,
          }),
        ],
      }),

      new Paragraph({
        spacing: { line: doubleSpacing, after: 160 },
        children: [
          new TextRun({
            text: "AIM",
            bold: true,
            size: 24,
            font,
          }),
        ],
      }),

      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        spacing: { line: doubleSpacing, after: 160 },
        indent: { left: 360, firstLine: 500 },
        children: [
          new TextRun({
            text: aim.trim(),
            size: 24,
            font,
          }),
        ],
      }),

      new Paragraph({
        spacing: { line: doubleSpacing, after: 160 },
        children: [
          new TextRun({
            text: "OBJECTIVES",
            bold: true,
            size: 24,
            font,
          }),
        ],
      }),
    ];

    if (objectives.objectivesIntro) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          spacing: { line: doubleSpacing, after: 160 },
          indent: { left: 360, firstLine: 500 },
          children: [
            new TextRun({
              text: objectives.objectivesIntro,
              size: 24,
              font,
            }),
          ],
        })
      );
    }

    if (objectives.primaryObjectives.length > 0) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { line: doubleSpacing, after: 160 },
          indent: { left: 720 },
          children: [
            new TextRun({
              text: "Primary Objectives:",
              bold: true,
              size: 24,
              font,
            }),
          ],
        })
      );

      objectives.primaryObjectives.forEach((p) =>
        children.push(
          new Paragraph({
            bullet: { level: 1 },
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: doubleSpacing, after: 160 },
            indent: { left: 1080, hanging: 360 },
            children: [
              new TextRun({
                text: p.trim(),
                size: 24,
                font,
              }),
            ],
          })
        )
      );
    }

    if (objectives.secondaryObjectives.length > 0) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { line: doubleSpacing, after: 160 },
          indent: { left: 720 },
          children: [
            new TextRun({
              text: "Secondary Objectives:",
              bold: true,
              size: 24,
              font,
            }),
          ],
        })
      );

      objectives.secondaryObjectives.forEach((p) =>
        children.push(
          new Paragraph({
            bullet: { level: 1 },
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: doubleSpacing, after: 160 },
            indent: { left: 1080, hanging: 360 },
            children: [
              new TextRun({
                text: p.trim(),
                size: 24,
                font,
              }),
            ],
          })
        )
      );
    }

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              size: { width: 11907, height: 16839 },
              margin: {
                top: 1440,
                right: 1440,
                bottom: 1440,
                left: 2160,
              },
            },
          },
          children,
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "Aims_and_Objectives.docx");
  };

  return (
    <div>
      <Aim onDataChange={handleAimChange} />
      <Objectives onDataChange={handleObjectivesChange} />

      <div className="text-center mt-6 space-x-4">
        <button
          onClick={generateDocx}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700"
        >
          Generate Combined Word File
        </button>

        <button
          onClick={handleAddToMerge}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700"
        >
          Add to Merge
        </button>
      </div>
    </div>
  );
};

export default AimsAndObjectives;

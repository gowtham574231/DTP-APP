import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  LevelFormat,
} from "docx";
import { saveAs } from "file-saver";
import ReferencesUI from "./ReferencesUI";
import { useMerge } from "../../context/MergeContext";
import { useFont } from "../../context/FontContext";

const References: React.FC = () => {
  const { fontFamily } = useFont();
  const [title, setTitle] = useState("REFERENCES");
  const [references, setReferences] = useState("");
  const [titleSize, setTitleSize] = useState(14);
  const [bodySize, setBodySize] = useState(12);
  const [lineSpacing, setLineSpacing] = useState(2.0);

  const navigate = useNavigate();
  const { addSection } = useMerge(); // ✅ use global merge

  const generateDocx = async () => {
    if (!references.trim()) {
      alert("Please enter at least one reference!");
      return;
    }

    const lines = references
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line !== "");

    const doc = new Document({
      numbering: {
        config: [
          {
            reference: "ref-numbering",
            levels: [
              {
                level: 0,
                format: LevelFormat.DECIMAL,
                text: "%1.",
                alignment: AlignmentType.LEFT,
                style: {
                  paragraph: {
                    indent: { left: 720, hanging: 360 },
                  },
                },
              },
            ],
          },
        ],
      },
      sections: [
        {
          properties: {
            page: {
              size: { width: 11907, height: 16839 },
              margin: { top: 1440, right: 1440, bottom: 1440, left: 2160 },
            },
          },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 0, line: lineSpacing * 240, after: 160 },
              children: [
                new TextRun({
                  text: title.toUpperCase(),
                  bold: true,
                  size: titleSize * 2,
                  font: fontFamily,
                }),
              ],
            }),
            ...lines.map(
              (ref) =>
                new Paragraph({
                  numbering: { reference: "ref-numbering", level: 0 },
                  alignment: AlignmentType.JUSTIFIED,
                  spacing: { after: 160, line: lineSpacing * 240 },
                  children: [
                    new TextRun({ text: ref, size: bodySize * 2, font: fontFamily }),
                  ],
                })
            ),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${title.replace(/\s+/g, "_")}.docx`);
  };

  // ✅ Merge into global mergedSections
  const handleMerge = () => {
    if (!references.trim()) {
      alert("Please add at least one reference to merge!");
      return;
    }

    addSection({
      title,
      paragraphs: references,
      fontFamily,
      titleSize,
      bodySize,
      lineSpacing,
    });

    navigate("/merged");
  };

  return (
    <ReferencesUI
      title={title}
      setTitle={setTitle}
      references={references}
      setReferences={setReferences}
      titleSize={titleSize}
      setTitleSize={setTitleSize}
      bodySize={bodySize}
      setBodySize={setBodySize}
      lineSpacing={lineSpacing}
      setLineSpacing={setLineSpacing}
      generateDocx={generateDocx}
      onMerge={handleMerge} // ✅ Pass merge button
    />
  );
};

export default References;
  
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Document, Packer, Paragraph, TextRun, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import IntroductionUI from "./IntroductionUI";
import { useMerge } from "../../context/MergeContext"; // ✅ use context
import { useFont } from "../../context/FontContext"; // ✅ use font context

const Introduction: React.FC = () => {
  const { fontFamily } = useFont(); // ✅ get fontFamily from context
  const [title, setTitle] = useState("INTRODUCTION");
  const [paragraphs, setParagraphs] = useState("");
  const [titleSize, setTitleSize] = useState(14);
  const [bodySize, setBodySize] = useState(12);
  const [lineSpacing, setLineSpacing] = useState(2.0);

  const navigate = useNavigate();
  const { addSection } = useMerge(); 
 

  // Generate standalone Word file
  const handleGenerate = async () => {
    if (!paragraphs.trim()) {
      alert("Please enter some content before generating!");
      return;
    }

    const doc = new Document({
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
                  text: title,
                  bold: true,
                  size: titleSize * 2,
                  font: fontFamily,
                }),
              ],
            }),
            ...paragraphs
              .split(/\r?\n\s*\r?\n|[\r\n]+/)
              .filter((p) => p.trim() !== "")
              .map(
                (p) =>
                  new Paragraph({
                    alignment: AlignmentType.JUSTIFIED,
                    spacing: { before: 0, after: 160, line: lineSpacing * 240 },
                    indent: { firstLine: 720 },
                    children: [
                      new TextRun({
                        text: p.trim(),
                        size: bodySize * 2,
                        font: fontFamily,
                      }),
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

  // Merge into global merge context
  const handleMerge = () => {
    if (!paragraphs.trim()) {
      alert("Please add some content before merging!");
      return;
    }

    addSection({
      title,
      paragraphs,
      fontFamily,
      titleSize,
      bodySize,
      lineSpacing,
    });

    navigate("/merged");
  };

  return (
    <IntroductionUI
      title={title}
      setTitle={setTitle}
      paragraphs={paragraphs}
      setParagraphs={setParagraphs}
      titleSize={titleSize}
      setTitleSize={setTitleSize}
      bodySize={bodySize}
      setBodySize={setBodySize}
      lineSpacing={lineSpacing}
      setLineSpacing={setLineSpacing}
      onGenerate={handleGenerate}
      onMerge={handleMerge}
    />
  );
};

export default Introduction;

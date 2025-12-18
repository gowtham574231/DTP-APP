import React, { useState } from "react";
import { Document, Packer, Paragraph, TextRun, AlignmentType } from "docx";
import { saveAs } from "file-saver";
import ConclusionUI from "./ConclusionUI";
import { useNavigate } from "react-router-dom";
import { useMerge } from "../../context/MergeContext";
import { useFont } from "../../context/FontContext";

const Conclusion: React.FC = () => {
  const { fontFamily } = useFont();
  const [title, setTitle] = useState("CONCLUSION");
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
                    spacing: { after: 160, line: lineSpacing * 240 },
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

  // Merge this section into global merged list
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
    <ConclusionUI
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
      generateDocx={handleGenerate} // Standalone Word
      onMerge={handleMerge}          // Merge button
    />
  );
};

export default Conclusion;

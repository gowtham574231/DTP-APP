// src/components/merged/Merged.tsx
import React from "react";
import { useMerge } from "../../context/MergeContext";
import MergedUI from "./MergedUI";
import {
  Document,
  Packer,
  Paragraph,
  PageBreak,
  AlignmentType,
  LevelFormat,
  Table,
} from "docx";
import { saveAs } from "file-saver";

// Section builders
import { MergeIntroduction } from "./sections/MergeIntroduction";
import { MergeDiscussion } from "./sections/MergeDiscussion";
import { MergeConclusion } from "./sections/MergeConclusion";
import { MergeSummary } from "./sections/MergeSummary";
import { MergeListOfTables } from "./sections/Tables/MergeListOfTables";
import { MergeAimsAndObjectives } from "./sections/MergeAimsAndObjectives";
import { MergeTableOfContents } from "./sections/Tables/MergeTableOfContents";
import { MergeListOfFigures } from "./sections/Tables/MergeListOfFigures";
import { MergeCopyright } from "./sections/Certificates/MergeCopyright";
import { MergeDeclarationByCandidate } from "./sections/Certificates/MergeDeclarationByCandidate";
import { MergeDeclarationByGuide } from "./sections/Certificates/MergeDeclarationByGuide";
import { MergeHODAndPrincipal } from "./sections/Certificates/MergeHODAndPrincipal";
import { MergeListOfAbbreviations } from "./sections/Tables/MergeListOfAbbreviations";
import { useFont } from "../../context/FontContext";

// ✅ UNIVERSITY REQUIRED ORDER (SOURCE OF TRUTH)
const SECTION_ORDER = [
  "DECLARATION BY THE CANDIDATE",
  "CERTIFICATE BY THE GUIDE",
  "ENDORSEMENT BY HOD",
  "PRINCIPAL OF THE INSTITUTION",
  "COPYRIGHT",
  "LIST OF ABBREVIATIONS",
  "TABLE OF CONTENTS",
  "LIST OF TABLES",
  "LIST OF FIGURES",
  "INTRODUCTION",
  "OBJECTIVES",
  "DISCUSSION",
  "CONCLUSION",
  "SUMMARY",
];

// ✅ MAP UI TITLES → ORDER KEYS
const TITLE_MAP: Record<string, string> = {
  "DECLARATION BY THE CANDIDATE": "DECLARATION BY THE CANDIDATE",

  "DECLARATION BY THE GUIDE": "CERTIFICATE BY THE GUIDE",
  "CERTIFICATE BY THE GUIDE": "CERTIFICATE BY THE GUIDE",

  "ENDORSEMENT BY HOD & PRINCIPAL": "ENDORSEMENT BY HOD",
  "ENDORSEMENT BY HOD": "ENDORSEMENT BY HOD",

  "PRINCIPAL OF THE INSTITUTION": "PRINCIPAL OF THE INSTITUTION",

  "COPYRIGHT": "COPYRIGHT",
  "LIST OF ABBREVIATIONS": "LIST OF ABBREVIATIONS",
  "TABLE OF CONTENTS": "TABLE OF CONTENTS",
  "LIST OF TABLES": "LIST OF TABLES",
  "LIST OF FIGURES": "LIST OF FIGURES",

  "INTRODUCTION": "INTRODUCTION",
  "OBJECTIVES": "OBJECTIVES",
  "AIMS AND OBJECTIVES": "OBJECTIVES",

  "DISCUSSION": "DISCUSSION",
  "CONCLUSION": "CONCLUSION",
  "SUMMARY": "SUMMARY",
};

const normalize = (title?: string) =>
  title?.toUpperCase().replace(/\s+/g, " ").trim() || "";

const getOrderKey = (title?: string) => {
  const t = normalize(title);
  return TITLE_MAP[t] || t;
};

const sortSections = (sections: any[]) =>
  [...sections].sort((a, b) => {
    const aIndex = SECTION_ORDER.indexOf(getOrderKey(a.title));
    const bIndex = SECTION_ORDER.indexOf(getOrderKey(b.title));
    return (aIndex === -1 ? 999 : aIndex) - (bIndex === -1 ? 999 : bIndex);
  });

const Merged: React.FC = () => {
  const { fontFamily } = useFont();
  const { mergedSections, clearAll, deleteSection, reorderSections } =
    useMerge();

  // ✅ SORT FOR UI + DOWNLOAD
  const orderedSections = sortSections(mergedSections);

  const onGenerate = async () => {
    if (!orderedSections.length) {
      alert("No sections added yet.");
      return;
    }

    const children: (Paragraph | Table)[] = [];

    orderedSections.forEach((section, idx) => {
      let built: (Paragraph | Table | PageBreak)[] = [];

      switch (getOrderKey(section.title)) {
        case "DECLARATION BY THE CANDIDATE":
          built = MergeDeclarationByCandidate(section,fontFamily);
          break;

        case "CERTIFICATE BY THE GUIDE":
          built = MergeDeclarationByGuide(section,fontFamily);
          break;

        case "ENDORSEMENT BY HOD":
        case "PRINCIPAL OF THE INSTITUTION":
          built = MergeHODAndPrincipal(section,fontFamily);
          break;

        case "COPYRIGHT":
          built = MergeCopyright(section,fontFamily);
          break;

        case "LIST OF ABBREVIATIONS":
          built = MergeListOfAbbreviations(section,fontFamily);
          break;

        case "TABLE OF CONTENTS":
          built = MergeTableOfContents(section,fontFamily);
          break;

        case "LIST OF TABLES":
          built = MergeListOfTables(
            (section as any).tables || [],
            fontFamily,
            (section as any).startNumber || 1
          );
          break;

        case "LIST OF FIGURES":
          built = MergeListOfFigures(
            fontFamily,
            (section as any).figures || [],
            (section as any).startNumber || 1,
          );
          break;

        case "INTRODUCTION":
          built = MergeIntroduction(section,fontFamily);
          break;

        case "OBJECTIVES":
          built = MergeAimsAndObjectives(section,fontFamily);
          break;

        case "DISCUSSION":
          built = MergeDiscussion(section,fontFamily);
          break;

        case "CONCLUSION":
          built = MergeConclusion(section,fontFamily);
          break;

        case "SUMMARY":
          built = MergeSummary(section,fontFamily);
          break;
      }

      built.forEach((el) => {
        if (!el) return;
        if (el instanceof PageBreak) {
          children.push(new Paragraph({ children: [el] }));
        } else {
          children.push(el);
        }
      });

      if (idx < orderedSections.length - 1) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }
    });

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
    saveAs(blob, "Merged_Report.docx");
  };

  return (
    <MergedUI
      onGenerate={onGenerate}
      onClear={clearAll}
      mergedSections={orderedSections}
      deleteSection={deleteSection}
      reorderSections={reorderSections}
    />
  );
};

export default Merged;

import React, { useState } from "react";
import { SectionData } from "../../context/MergeContext";

interface MergedUIProps {
  mergedSections: SectionData[];
  onGenerate: () => void;
  onClear: () => void;
  deleteSection: (index: number) => void;
  reorderSections: (from: number, to: number) => void;
}

const MergedUI: React.FC<MergedUIProps> = ({
  mergedSections,
  onGenerate,
  onClear,
  deleteSection,
  reorderSections,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-2">Merged Sections</h2>

      <p className="text-sm text-gray-600 mb-3">
        Total No. of Items:{" "}
        <span className="font-semibold">{mergedSections.length}</span>
      </p>

      {mergedSections.length === 0 && <p>No sections added yet.</p>}

      <ul className="space-y-2">
        {mergedSections.map((section, idx) => (
          <li
            key={idx}
            draggable
            onDragStart={() => setDragIndex(idx)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragIndex !== null && dragIndex !== idx) {
                reorderSections(dragIndex, idx);
              }
              setDragIndex(null);
            }}
            className="flex justify-between items-center p-2 border rounded bg-gray-50 cursor-move"
          >
            {/* LEFT SIDE: NUMBER + TITLE */}
            <span>
               {section.title}
            </span>

            {/* RIGHT SIDE: BUTTONS (UNCHANGED) */}
            <div className="flex gap-2">
              <button
                disabled={idx === 0}
                onClick={() => reorderSections(idx, idx - 1)}
                className="px-2 py-1 bg-gray-300 rounded disabled:opacity-40"
              >
                ↑
              </button>

              <button
                disabled={idx === mergedSections.length - 1}
                onClick={() => reorderSections(idx, idx + 1)}
                className="px-2 py-1 bg-gray-300 rounded disabled:opacity-40"
              >
                ↓
              </button>

              <button
                onClick={() => deleteSection(idx)}
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-2">
        <button
          onClick={onGenerate}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Download Word
        </button>
        <button
          onClick={onClear}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default MergedUI;

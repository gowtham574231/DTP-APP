<div className="bg-white border-b px-4 py-2 flex justify-end">
  <select
    value={fontFamily}
    onChange={(e) => setFontFamily(e.target.value)}
    className="border px-3 py-1 rounded text-sm"
  >
    <option value="Times New Roman">Times New Roman</option>
    <option value="Arial">Arial</option>
  </select>
</div>

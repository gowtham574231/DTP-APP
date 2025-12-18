import { useFont } from "../../context/FontContext";

const FontHeader = () => {
  const { fontFamily, setFontFamily } = useFont();

  return (
    <select
      value={fontFamily}
      onChange={(e) => setFontFamily(e.target.value)}
      className="border px-3 py-1 rounded text-sm"
    >
      <option value="Times New Roman">Times New Roman</option>
      <option value="Arial">Arial</option>
    </select>
  );
};

export default FontHeader;

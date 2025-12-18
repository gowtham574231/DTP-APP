import React, { createContext, useContext, useState } from "react";

type FontContextType = {
  fontFamily: string;
  setFontFamily: (font: string) => void;
};

const FontContext = createContext<FontContextType | null>(null);

export const FontProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontFamily, setFontFamily] = useState("Times New Roman");

  return (
    <FontContext.Provider value={{ fontFamily, setFontFamily }}>
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => {
  const ctx = useContext(FontContext);
  if (!ctx) throw new Error("useFont must be used inside FontProvider");
  return ctx;
};

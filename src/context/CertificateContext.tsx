import React, { createContext, useContext, useState } from "react";

export interface CertificateContextType {
  // Dissertation details
  title: string;
  setTitle: (title: string) => void;

  candidateName: string;
  setCandidateName: (name: string) => void;

  guideName: string;
  setGuideName: (name: string) => void;

  guideDesignation: string;
  setGuideDesignation: (designation: string) => void;

  // Common details
  date: string;
  setDate: (date: string) => void;

  place: string;
  setPlace: (place: string) => void;

  institutionName: string;               // ✅ added
  setInstitutionName: (name: string) => void; // ✅ added

  // HOD & Principal details
  hodName: string;
  setHodName: (name: string) => void;

  principalName: string;
  setPrincipalName: (name: string) => void;
}

// Create context
const CertificateContext = createContext<CertificateContextType | undefined>(
  undefined
);

// Hook to access the context
export const useCertificate = () => {
  const context = useContext(CertificateContext);
  if (!context) {
    throw new Error("useCertificate must be used within a CertificateProvider");
  }
  return context;
};

// Provider component
export const CertificateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Dissertation details
  const [title, setTitle] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [guideName, setGuideName] = useState("");
  const [guideDesignation, setGuideDesignation] = useState("");

  // Common details
  const [date, setDate] = useState("");
  const [place, setPlace] = useState("");
  const [institutionName, setInstitutionName] = useState(""); // ✅ global

  // HOD & Principal details
  const [hodName, setHodName] = useState("");
  const [principalName, setPrincipalName] = useState("");

  return (
    <CertificateContext.Provider
      value={{
        title,
        setTitle,
        candidateName,
        setCandidateName,
        guideName,
        setGuideName,
        guideDesignation,
        setGuideDesignation,
        date,
        setDate,
        place,
        setPlace,
        institutionName,       // ✅ included
        setInstitutionName,    // ✅ included
        hodName,
        setHodName,
        principalName,
        setPrincipalName,
      }}
    >
      {children}
    </CertificateContext.Provider>
  );
};

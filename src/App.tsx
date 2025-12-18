import React, { useState } from "react";
import Sidebar from "./components/sidebar/Sidebar";
import { Routes, Route, useNavigate } from "react-router-dom";

import Introduction from "./components/introduction/Introduction";
import Discussion from "./components/discussion/Discussion";
import Summary from "./components/summary/Summary";
import Conclusion from "./components/conclusion/Conclusion";
import References from "./components/references/References";
import Results from "./components/results/Results";

import ListOfTables from "./components/listOfTables/ListOfTables";
import ListOfFigures from "./components/listOfFigures/ListOfFigures";
import TableOfContents from "./components/tableOfContents/TableOfContents";
import ListOfAbbreviations from "./components/ListOfAbbreviations/ListOfAbbreviations";

import DeclarationByCandidate from "./components/certificate/DeclarationByCandidate/DeclarationByCandidate";
import DeclarationByGuide from "./components/certificate/DeclarationByGuide/DeclarationByGuide";
import HODPrincipal from "./components/certificate/HOD&Principal/HOD&Principal";
import Copyright from "./components/certificate/Copyright/Copyright";

import Merged from "./components/merged/Merged";
import AimsAndObjectives from "./components/aims/AimsAndObjectives";

import { CertificateProvider } from "./context/CertificateContext";
import FontHeader from "./components/header/FontHeader";

interface TableItem {
  number: string;
  title: string;
  page: string;
}

interface FigureItem {
  number: string;
  caption: string;
  page: string;
}

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState("Introduction");
  const [tableList, setTableList] = useState<TableItem[]>([]);
  const [figureList, setFigureList] = useState<FigureItem[]>([]);

  const navigate = useNavigate();

  const handleSelect = (feature: string) => {
    setActiveFeature(feature);
    switch (feature) {
      case "Introduction":
        navigate("/");
        break;
      case "AimsAndObjectives":
        navigate("/aims");
        break;
      case "Discussion":
        navigate("/discussion");
        break;
      case "Summary":
        navigate("/summary");
        break;
      case "Conclusion":
        navigate("/conclusion");
        break;
      case "References":
        navigate("/references");
        break;
      case "Results":
        navigate("/results");
        break;
      case "List of Tables":
        navigate("/list-of-tables");
        break;
      case "List of Figures":
        navigate("/list-of-figures");
        break;
      case "List of Abbreviations":
        navigate("/list-of-abbreviations");
        break;
      case "Table of Contents":
        navigate("/table-of-contents");
        break;
      case "Decl by Candidate":
        navigate("/declaration-by-candidate");
        break;
      case "Decl by Guide":
        navigate("/decl-by-guide");
        break;
      case "HOD & Principal":
        navigate("/hod-principal");
        break;
      case "Copyright":
        navigate("/copyright");
        break;
      case "Merged":
        navigate("/merged");
        break;
      default:
        break;
    }
  };

  return (
    <CertificateProvider>
      {/* ROOT LAYOUT */}
      <div className="flex min-h-screen bg-gray-100">
        {/* SIDEBAR */}
        <Sidebar active={activeFeature} onSelect={handleSelect} />

        {/* RIGHT SIDE */}
        <div className="flex-1 flex flex-col">
          {/* HEADER */}
          <div className="bg-white border-b px-4 py-2 flex justify-end">
            <FontHeader />
          </div>

          {/* MAIN CONTENT */}
          <div className="flex-1 p-4 overflow-y-auto">
            <Routes>
              {/* Sections */}
              <Route path="/" element={<Introduction />} />
              <Route path="/discussion" element={<Discussion />} />
              <Route path="/summary" element={<Summary />} />
              <Route path="/conclusion" element={<Conclusion />} />
              <Route path="/references" element={<References />} />
              <Route path="/aims" element={<AimsAndObjectives />} />

              {/* Certificates */}
              <Route
                path="/declaration-by-candidate"
                element={<DeclarationByCandidate />}
              />
              <Route
                path="/decl-by-guide"
                element={<DeclarationByGuide />}
              />
              <Route
                path="/hod-principal"
                element={<HODPrincipal />}
              />
              <Route path="/copyright" element={<Copyright />} />

              {/* Lists */}
              <Route
                path="/results"
                element={
                  <Results
                    onTablesExtracted={setTableList}
                    onFiguresExtracted={setFigureList}
                  />
                }
              />
              <Route
                path="/list-of-tables"
                element={<ListOfTables tables={tableList} />}
              />
              <Route
                path="/list-of-figures"
                element={<ListOfFigures figures={figureList} />}
              />
              <Route
                path="/list-of-abbreviations"
                element={<ListOfAbbreviations />}
              />
              <Route
                path="/table-of-contents"
                element={<TableOfContents />}
              />

              {/* Merged */}
              <Route path="/merged" element={<Merged />} />
            </Routes>
          </div>
        </div>
      </div>
    </CertificateProvider>
  );
};

export default App;

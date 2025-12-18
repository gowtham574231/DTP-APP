import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { CertificateProvider } from "./context/CertificateContext";
import { MergeProvider } from "./context/MergeContext"; // ✅ add
import { FontProvider } from "./context/FontContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
    <FontProvider>
      <CertificateProvider>
        <MergeProvider>  
          <App />
        </MergeProvider>
      </CertificateProvider>
      </FontProvider>
    </BrowserRouter>
  </React.StrictMode>
);

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./contexts/ThemeContext";
import { I18nProvider } from "./contexts/I18nContext";
import "./index.css";
import Pattern from "./assets/Pattern.svg";
document.body.style.backgroundImage = `url(${Pattern})`;
document.body.style.backgroundSize = "auto";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ThemeProvider>
  </BrowserRouter>
);

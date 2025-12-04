import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import { TextProvider } from "./context/TextContext";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

function RootWrapper() {
  const { dark } = useTheme();
  return (
    <div className={dark ? "dark" : ""}>
      <App />
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <TextProvider>
      <RootWrapper />
    </TextProvider>
  </ThemeProvider>
);

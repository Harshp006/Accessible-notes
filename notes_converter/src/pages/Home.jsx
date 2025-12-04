import React from "react";
import TextInputPanel from "../components/TextInputPanel";
import AccessibilityPanel from "../components/AccessibilityPanel";
import ReaderView from "../components/ReaderView";
import SummaryBox from "../components/SummaryBox";
import { useText } from "../context/TextContext";

export default function Home() {
  const { settings } = useText();

  return (
    <div
      className={`min-h-screen p-4 sm:p-6 lg:p-12 transition-all duration-300
        ${settings.focusMode ? "bg-gray-100" : ""}
        ${settings.highContrast ? "bg-black text-white" : ""}
      `}
      style={{
        fontFamily: settings.dyslexicFont ? "'OpenDyslexic', sans-serif" : "sans-serif",
        lineHeight: settings.lineSpacing,
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <TextInputPanel />
          <AccessibilityPanel />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <ReaderView />
          <SummaryBox />
        </div>
      </div>
    </div>
  );
}

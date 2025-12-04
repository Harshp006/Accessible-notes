import React, { useMemo } from "react";
import { useText } from "../context/TextContext";
import { splitParagraphs } from "../utils/textProcessor";
import { findHighlights } from "../utils/highlightEngine";

export default function ReaderView() {
  const { processedText, settings, setHighlights, highlights } = useText();
  const paragraphs = useMemo(() => splitParagraphs(processedText), [processedText]);

  // auto compute highlights when paragraphs change
  React.useEffect(() => {
    const h = findHighlights(paragraphs);
    setHighlights(h);
  }, [processedText]);

  const style = {
    lineHeight: settings.lineSpacing,
    fontFamily: settings.dyslexicFont ? "'OpenDyslexic', system-ui, sans-serif" : "inherit",
  };

  return (
    <div className={`bg-white p-4 rounded shadow ${settings.highContrast ? "bg-black text-white" : ""}`}>
      {paragraphs.length === 0 && <div className="text-sm text-gray-500">No processed text. Paste and click Process.</div>}
      {paragraphs.map((p, pi) => (
        <div key={pi} className={`mb-4 p-2 rounded ${settings.focusMode ? (highlights.some(h => h.pIndex === pi) ? "ring-2 ring-orange-400" : "opacity-50") : ""}`}>
          <p style={style}>{p}</p>
        </div>
      ))}
    </div>
  );
}

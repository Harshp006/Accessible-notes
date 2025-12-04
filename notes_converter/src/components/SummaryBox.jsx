import React from "react";
import { useText } from "../context/TextContext";
import { summarizeText } from "../utils/summarize";

export default function SummaryBox() {
  const { originalText, summary, setSummary } = useText();

  const handleSummarize = () => {
    const result = summarizeText(originalText, 5); // 5 sentences
    setSummary(result);
  };

  return (
    <div className="p-4 border rounded shadow space-y-2">
      <h2 className="font-bold text-lg">Summary</h2>
      <button
        onClick={handleSummarize}
        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Generate Summary
      </button>
      <p className="whitespace-pre-wrap">{summary || "Enter text above to generate summary."}</p>
    </div>
  );
}

// src/components/TextInputPanel.jsx
import React, { useState } from "react";
import { useText } from "../context/TextContext"; // ✅ must be a named import
import { cleanText } from "../utils/textProcessor";

export default function TextInputPanel() {
  const {
    originalText,
    setOriginalText,
    processedText,
    setProcessedText,
    summary,
    setSummary,
    setHighlights,
    saveCurrentNote, // exposed from TextContext
  } = useText();

  const [local, setLocal] = useState(originalText || "");

  // Process the text
  function handleProcess() {
    const cleaned = cleanText(local);
    setOriginalText(local);
    setProcessedText(cleaned);
    setSummary(""); // reset summary for now
    setHighlights([]);
  }

  // Handle file upload
  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLocal(String(ev.target.result));
    };
    reader.readAsText(f);
  }

  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <label className="block mb-2 font-medium text-gray-700">Paste notes or upload .txt</label>

      <textarea
        value={local}
        onChange={(e) => setLocal(e.target.value)}
        rows={8}
        className="w-full border border-gray-300 p-2 rounded mb-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
        placeholder="Paste lecture notes here..."
      />

      <div className="flex flex-wrap gap-2">
        <input
          type="file"
          accept=".txt"
          onChange={handleFile}
          className="px-3 py-1 border rounded cursor-pointer"
        />
        <button
          onClick={handleProcess}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition"
        >
          Process
        </button>
        <button
          onClick={saveCurrentNote}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}

import React, { createContext, useState, useContext } from "react";
import { auth } from "../services/firebase"; // Firebase auth
import { saveNote } from "../services/notes"; // Firebase notes helper

const TextContext = createContext();

export function TextProvider({ children }) {
  const [originalText, setOriginalText] = useState("");
  const [processedText, setProcessedText] = useState("");
  const [summary, setSummary] = useState("");
  const [highlights, setHighlights] = useState([]);
  const [settings, setSettings] = useState({
    dyslexicFont: false,
    lineSpacing: 1.6,
    focusMode: false,
    highContrast: false,
  });

  // ✅ Save note only if user is logged in
  const saveCurrentNote = async () => {
    if (!originalText) return alert("Nothing to save!");

    const user = auth.currentUser;
    if (!user) return alert("Please log in to save notes!");

    try {
      await saveNote({
        text: originalText,
        summary,
        userId: user.uid, // associate note with the logged-in user
      });
      alert("Note saved successfully!");
    } catch (error) {
      console.error(error);
      alert("Error saving note");
    }
  };

  const value = {
    originalText,
    setOriginalText,
    processedText,
    setProcessedText,
    summary,
    setSummary,
    highlights,
    setHighlights,
    settings,
    setSettings,
    saveCurrentNote, // expose the save function
  };

  return <TextContext.Provider value={value}>{children}</TextContext.Provider>;
}

export function useText() {
  return useContext(TextContext);
}

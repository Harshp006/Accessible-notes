// src/pages/SavedNotes.jsx
import React, { useEffect, useState } from "react";
import { getNotes } from "../services/notes";

export default function SavedNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function fetchNotes() {
      const data = await getNotes();
      setNotes(data);
    }
    fetchNotes();
  }, []);

  if (notes.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        No saved notes (or Firebase not configured).
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map(note => (
        <div key={note.id} className="bg-white shadow-md rounded-lg p-4 break-words">
          <p className="text-gray-800">{note.text}</p>
          {note.summary && (
            <p className="mt-2 text-sm text-gray-500 font-semibold">Summary: {note.summary}</p>
          )}
          <p className="mt-1 text-xs text-gray-400">
            {new Date(note.createdAt.seconds * 1000).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

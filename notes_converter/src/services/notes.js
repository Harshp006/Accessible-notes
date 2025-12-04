// src/services/notes.js
import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

const notesCollection = collection(db, "notes");

// Save a note
export async function saveNote(note) {
  try {
    const docRef = await addDoc(notesCollection, {
      ...note,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding note: ", error);
  }
}

// Get all notes
export async function getNotes() {
  try {
    const q = query(notesCollection, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching notes: ", error);
    return [];
  }
}

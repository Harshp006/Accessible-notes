


// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB_jK_IK5REJwdxJw38FhpMkJr9yK-2HW4",
  authDomain: "accessiblenotes.firebaseapp.com",
  projectId: "accessiblenotes",
  storageBucket: "accessiblenotes.firebasestorage.app",
  messagingSenderId: "82349028306",
  appId: "1:82349028306:web:841607ee76874eb30b8e0b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore & Auth as named exports
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// Optional default export
export default app;

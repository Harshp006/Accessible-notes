import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { auth, provider } from "../services/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

export default function Header() {
  const { dark, setDark } = useTheme();
  const [user, setUser] = useState(null);

  // Listen to auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  return (
    <header
      className={`${
        dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } shadow-md transition-colors duration-300`}
    >
      <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link to="/" className="font-extrabold text-2xl tracking-wide">
          Accessible Notes
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/saved"
            className="px-3 py-1 rounded hover:bg-gray-200 transition"
          >
            Saved Notes
          </Link>

          {/* Google Login / Logout */}
          {user ? (
            <button
              onClick={handleLogout}
              className="px-3 py-1 border rounded hover:bg-gray-200 transition"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="px-3 py-1 border rounded hover:bg-gray-200 transition"
            >
              Login
            </button>
          )}

          {/* Dark / Light toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 border rounded hover:bg-gray-200 transition"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}

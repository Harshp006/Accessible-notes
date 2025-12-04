/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // all your React components
  ],
  theme: {
    extend: {
      colors: {
        brandOrange: "#ec4415",
        brandDark: "#1f1f1f",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        dyslexic: ["OpenDyslexic", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};

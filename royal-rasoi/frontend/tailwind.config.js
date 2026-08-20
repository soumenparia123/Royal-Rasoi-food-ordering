/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#1B1310",
        surface: "#241A16",
        surface2: "#2E211C",
        marigold: "#E8A93B",
        marigoldDark: "#C4872A",
        maroon: "#7A1620",
        maroonLight: "#9C2530",
        cream: "#F6EEE3",
        creamMuted: "#CBB9A6",
        leaf: "#4F7A4A",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(0,0,0,0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00ff88",
        secondary: "#00d4ff",
        accent: "#a855f7",
        danger: "#ff4444",
        warning: "#ffbb00",
        background: "#030712",
        card: "rgba(255,255,255,0.04)"
      },
    },
  },
  plugins: [],
};

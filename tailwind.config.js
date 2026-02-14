/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#63F511", // Le vert fluo Zemo
        "zemo-dark": "#0D1109", // Le fond principal
        "zemo-card": "#161C10", // Les inputs
        "zemo-border": "#2D3724", // Les contours
      },
    },
  },
  plugins: [],
};

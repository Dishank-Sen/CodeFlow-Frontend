/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  safelist: [
    "h-[2px]",        // force generate
    "bg-blue-400",
    "absolute",
    "bottom-0",
    "left-0",
    "right-0",
    "font-vt323"
  ],
  theme: {
    extend: {
      fontFamily: {
        vt323: ["VT323", "monospace"],
      },
    },
  },
  plugins: [],
};

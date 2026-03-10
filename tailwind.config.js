export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Roboto Mono", "ui-monospace", "SFMono-Regular"],
      },
      colors: {
        accent: "#38bdf8", // electric-ish cyan
        accentSoft: "#0ea5e9",
        bgDeep: "#020617", // main background
        bgGlass: "#020617cc", // glassmorphism overlay-ish
      },
      boxShadow: {
        glass: "0 18px 45px rgba(15,23,42,0.75)",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#1A1A1A",
        muted: "#767676",
        mutedDark: "#A8A8A8", // grey text on dark sections
        line: "#E5E5E5",
        lineDark: "#2A2A2A", // divider on dark sections
        sand: "#F7F6F4",   // subtle warm-neutral band background
        charcoal: "#1B1B1B", // dark charcoal panels/cards
        silver: "#C9CCD1",   // logo silver accent
        accent: "#E10600", // racing red — CTAs, price, discount tags
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.18em",
      },
    },
  },
  plugins: [],
};

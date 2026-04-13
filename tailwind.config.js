/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["'Cormorant Garamond'", "serif"],
        garamond: ["'EB Garamond'", "serif"],
        didot: ["'Playfair Display'", "serif"],
        sans: ["'Jost'", "sans-serif"],
        mono: ["'Courier Prime'", "monospace"],
      },
      colors: {
        cream: "#F5F0E8",
        gold: "#C9A96E",
        "gold-light": "#E8D5A3",
        "gold-dark": "#8B6914",
        obsidian: "#0A0A0A",
        charcoal: "#1A1A1A",
        mist: "#F8F5EF",
        sand: "#D4C5A9",
        bronze: "#8B6914",
      },
      letterSpacing: {
        "ultra-wide": "0.4em",
        "mega-wide": "0.6em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        shimmer: "shimmer 2s infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(40px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

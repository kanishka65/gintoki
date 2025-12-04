module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#6C4DFF",
          light: "#9A7CFF",
          dark: "#4729D1",
        },
        accent: {
          blue: "#4FD1FF",
          coral: "#FF6B81",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #6C4DFF 0%, #FF6B81 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
      },
      boxShadow: {
        soft: "0 4px 15px rgba(0,0,0,0.15)",
        medium: "0 8px 25px rgba(0,0,0,0.2)",
      },
      animation: {
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

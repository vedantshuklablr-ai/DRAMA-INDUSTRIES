import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        drama: {
          dark: "#08090c",
          card: "#12141c",
          surface: "#181a26",
          border: "#262a3d",
          electric: "#00d2ff",
          cyan: "#00f0ff",
          red: "#e50914",
          crimson: "#ff2a4b",
          gold: "#e6b91e",
          silver: "#a0a5b8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-outfit)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "cinema-vignette": "radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(8,9,12,0.85) 75%, rgba(8,9,12,1) 100%)",
        "card-glass": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        "electric-glow": "0 0 25px -5px rgba(0, 210, 255, 0.4)",
        "red-glow": "0 0 25px -5px rgba(229, 9, 20, 0.4)",
        "card-glow": "0 10px 30px -10px rgba(0, 0, 0, 0.8)",
      },
      animation: {
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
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
export default config;

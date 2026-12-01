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
        parchment: {
          DEFAULT: "#FFFFFF",
          50: "#FFFFFF",
          100: "#FAFAFA",
          200: "#F3F3F3",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
        },
        forest: {
          DEFAULT: "#141414",
          light: "#2E2E2E",
          dark: "#000000",
          hover: "#262626",
        },
        gold: {
          DEFAULT: "#141414",
          light: "#404040",
          dark: "#000000",
          subtle: "#F5F5F5",
        },
        emerald: {
          download: "#141414",
          hover: "#2E2E2E",
        },
        surface: {
          card: "#FFFFFF",
          border: "#1A1A1A",
          muted: "#F7F7F7",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-sketch)", "Architects Daughter", "cursive"],
        heading: ["var(--font-sketch)", "Architects Daughter", "cursive"],
        body: ["var(--font-pencil)", "Patrick Hand", "cursive", "sans-serif"],
      },
      boxShadow: {
        'card': '3px 3px 0px #1A1A1A',
        'card-hover': '5px 5px 0px #141414',
        'gold-glow': '4px 4px 0px #141414',
      },
    },
  },
  plugins: [],
};
export default config;

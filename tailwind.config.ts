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
        paper: {
          DEFAULT: "#FFFFFF",
          soft: "#F8FAFC",
        },
        pencil: {
          DEFAULT: "#1E1E1E",
          muted: "#525252",
          light: "#D4D4D4",
        },
        puffblue: {
          DEFAULT: "#2B84C7",
          hover: "#1F6CA6",
          soft: "#EAF4FB",
        },
        puffcoral: {
          DEFAULT: "#E56B55",
          hover: "#C9543F",
          soft: "#FDF1EE",
        },
      },
      fontFamily: {
        cinzel: ["var(--font-sketch)", "Architects Daughter", "cursive"],
        heading: ["var(--font-sketch)", "Architects Daughter", "cursive"],
        body: ["var(--font-pencil)", "Patrick Hand", "cursive", "sans-serif"],
      },
      boxShadow: {
        'card': '3px 3px 0px #1E1E1E',
        'card-hover': '5px 5px 0px #2B84C7',
        'gold-glow': '4px 4px 0px #E56B55',
      },
    },
  },
  plugins: [],
};
export default config;

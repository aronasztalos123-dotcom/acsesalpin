import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f172a",
          mid: "#1e293b",
          light: "#334155",
        },
        amber: {
          DEFAULT: "#f59e0b",
          dark: "#d97706",
          light: "#fbbf24",
        },
      },
      fontFamily: {
        bebas: ["var(--font-bebas)", "Bebas Neue", "cursive"],
        barlow: ["var(--font-barlow)", "Barlow", "sans-serif"],
        "barlow-condensed": ["var(--font-barlow-condensed)", "Barlow Condensed", "sans-serif"],
      },
      backgroundImage: {
        "grid-navy": `
          linear-gradient(rgba(245,158,11,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(245,158,11,0.04) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        "grid": "60px 60px",
      },
    },
  },
  plugins: [],
};
export default config;

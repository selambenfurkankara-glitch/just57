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
        ink: "#0B0B0C",
        paper: "#FAFAF8",
        mist: "#F0F0ED",
        line: "#E3E3DF",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 0, 0, 0.08)",
        lift: "0 18px 50px rgba(0, 0, 0, 0.10)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Segoe UI",
          "sans-serif",
        ],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.58" },
          "50%": { transform: "scale(1.08)", opacity: "0.82" },
        },
      },
      animation: {
        breathe: "breathe 3.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

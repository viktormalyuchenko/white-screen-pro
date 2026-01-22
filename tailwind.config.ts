// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      letterSpacing: {
        tight: "-0.02em",
        tighter: "-0.04em",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      animation: {
        "win-spin": "win-spin 3s cubic-bezier(0.4, 0, 0.2, 1) infinite",
      },
      keyframes: {
        "win-spin": {
          "0%": { transform: "rotate(0deg)", opacity: "0" },
          "20%": { opacity: "1" },
          "50%": { transform: "rotate(450deg)" },
          "100%": { transform: "rotate(720deg)", opacity: "0" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;

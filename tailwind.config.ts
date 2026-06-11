import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c1715",
        forest: "#123d31",
        leaf: "#1f7a5a",
        copper: "#c9783c",
        gold: "#d7a64b",
        ivory: "#fbf7ef",
        clay: "#a84f35",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 24px 80px rgba(12, 23, 21, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;

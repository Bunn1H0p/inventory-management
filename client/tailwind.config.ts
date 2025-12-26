import type { Config } from "tailwindcss";

const config: Config = {
  // Keeping this is fine; your theming is handled by `.theme-dark` + CSS variables now.
  darkMode: "class",

  // Safe catch-all while you’re iterating
  content: ["./**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },

  // No plugins needed for theming in Tailwind v4 native setup
  plugins: [],
};

export default config;

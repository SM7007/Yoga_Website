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
        background: "var(--background)",
        foreground: "var(--foreground)",
        brown: {
          DEFAULT: "#b26b24",
          dark: "#8f551c",
        },
        teal: {
          DEFAULT: "#224b51",
          dark: "#1d484e",
        },
        cream: {
          DEFAULT: "#faf7f2",
          dark: "#f2efe9",
        }
      },
    },
  },
  plugins: [],
};
export default config;

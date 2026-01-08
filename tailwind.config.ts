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
        background: "#09090b", // zinc-950
        foreground: "#fafafa", // zinc-50
        border: "#27272a", // zinc-800
        primary: "#fafafa",
        muted: "#a1a1aa", // zinc-400
      },
      borderRadius: {
        DEFAULT: "1rem", // rounded-2xl
      },
    },
  },
  plugins: [],
};
export default config;

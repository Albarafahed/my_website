import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#26332D",
        navy: "#26332D",
        "navy-light": "#536F5B",
        cyan: "#718A78",
        "muted-foreground": "#68746D",
      },
      boxShadow: {
        cyan: "0 12px 34px rgba(45, 61, 49, 0.08)",
        "cyan-lg": "0 18px 48px rgba(45, 61, 49, 0.10)",
      },
      backgroundImage: {
        "hero-grid": "linear-gradient(rgba(83, 111, 91, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(83, 111, 91, 0.045) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./store/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-background) / <alpha-value>)",
        foreground: "rgb(var(--color-text) / <alpha-value>)",
        primary: "rgb(var(--color-primary) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        card: "rgb(var(--color-card) / <alpha-value>)",
        border: "rgb(var(--color-border) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem"
      },
      boxShadow: {
        "soft-xl": "0 20px 45px rgba(15, 23, 42, 0.18)",
        glow: "0 0 0 1px rgba(16, 163, 127, 0.18), 0 14px 30px rgba(16, 163, 127, 0.16)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "hero-grid": "radial-gradient(circle at top, rgba(16, 163, 127, 0.14), transparent 38%), linear-gradient(180deg, rgba(148, 163, 184, 0.05) 0%, rgba(2, 6, 23, 0) 100%)"
      }
    }
  },
  plugins: []
};

export default config;

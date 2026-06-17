import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        muted: "hsl(var(--muted))",
        card: "hsl(var(--card))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        }
      },
      boxShadow: {
        soft: "0 24px 80px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        display: ["var(--font-playfair)"],
        sans: ["var(--font-manrope)"]
      },
      backgroundImage: {
        "magazine-glow":
          "radial-gradient(circle at top left, rgba(20, 184, 166, 0.26), transparent 35%), radial-gradient(circle at right center, rgba(16, 185, 129, 0.18), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;

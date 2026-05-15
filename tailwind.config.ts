import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1a1814",
          soft: "#2d2822",
        },
        paper: {
          DEFAULT: "#faf6ee",
          warm: "#f5ede0",
          shadow: "#ebe2d2",
        },
        maroon: {
          DEFAULT: "#5a1f1a",
          deep: "#3d1411",
        },
        terracotta: {
          DEFAULT: "#c44d2b",
          soft: "#d97a5a",
        },
        sage: "#6b7c5b",
        dusk: "#b85c5c",
        gold: {
          DEFAULT: "#c89b3d",
          soft: "#e0bf6e",
        },
        line: "#d4cfc4",
        mute: "#8a8276",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "Iowan Old Style", "Georgia", "serif"],
        mono: ["var(--font-mono)", "Courier New", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(48px, 7.5vw, 108px)", { lineHeight: "0.96", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(36px, 5vw, 64px)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(32px, 4.5vw, 56px)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        eyebrow: ["11px", { lineHeight: "1.4", letterSpacing: "0.25em" }],
      },
      letterSpacing: {
        eyebrow: "0.25em",
        mono: "0.18em",
      },
      maxWidth: {
        site: "1400px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "stamp-in": {
          "0%": { opacity: "0", transform: "rotate(-20deg) scale(0.7)" },
          "100%": { opacity: "1", transform: "rotate(-8deg) scale(1)" },
        },
        "reveal-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        "stamp-in": "stamp-in 0.9s cubic-bezier(0.7, 0, 0.3, 1) 0.8s both",
        "reveal-up": "reveal-up 0.9s cubic-bezier(0.5, 0, 0.2, 1) both",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.7, 0, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

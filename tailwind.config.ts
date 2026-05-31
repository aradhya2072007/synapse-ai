import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0d0a08",
          secondary: "#16100e",
          tertiary: "#221815",
        },
        foreground: {
          DEFAULT: "#faf5f0",
          muted: "#c4b5a8",
          subtle: "#8a7a6d",
        },
        accent: {
          primary: "#f4a574",
          secondary: "#e87461",
          tertiary: "#c8956c",
        },
        border: {
          DEFAULT: "rgba(244, 165, 116, 0.08)",
          hover: "rgba(244, 165, 116, 0.18)",
        },
      },
      backgroundImage: {
        "gradient-mesh": `
          radial-gradient(at 20% 20%, rgba(244, 165, 116, 0.08) 0px, transparent 40%),
          radial-gradient(at 80% 10%, rgba(232, 116, 97, 0.06) 0px, transparent 40%),
          radial-gradient(at 40% 70%, rgba(200, 149, 108, 0.05) 0px, transparent 40%),
          radial-gradient(at 0% 100%, rgba(244, 165, 116, 0.06) 0px, transparent 50%)
        `,
      },
      boxShadow: {
        glow: "0 0 20px rgba(244, 165, 116, 0.12), 0 0 40px rgba(232, 116, 97, 0.06)",
        "glow-sm": "0 0 10px rgba(244, 165, 116, 0.08)",
        "glow-lg": "0 0 30px rgba(244, 165, 116, 0.25), 0 0 60px rgba(232, 116, 97, 0.15)",
        card: "0 4px 24px rgba(0, 0, 0, 0.35), 0 1px 2px rgba(0, 0, 0, 0.25)",
        "card-hover": "0 10px 30px rgba(0, 0, 0, 0.45), 0 2px 4px rgba(0, 0, 0, 0.35)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2.5s linear infinite",
        glow: "glow 3s ease-in-out infinite alternate",
        float: "float-slow 8s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%": { opacity: "0.4" },
          "100%": { opacity: "0.8" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(1deg)" },
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

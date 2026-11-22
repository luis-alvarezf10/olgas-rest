import type { Config } from "tailwindcss";

export default {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Exactos del logo de Olga's
        forest: { DEFAULT: "#17392C", deep: "#102A20", soft: "#1D4536", line: "#2F5747" },
        cream: { DEFAULT: "#EFE5D3", dim: "#C9C0AC", deep: "#E3D6BE" },
        // Acento dorado del mockup del hero: solo en detalles (estrellas, filetes)
        gold: "#E2A746",
        ember: "#C8442A",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        accent: ["var(--font-accent)", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        "in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        steam: {
          "0%": { opacity: "0", transform: "translateY(18px) scaleY(0.9)" },
          "35%": { opacity: "0.55" },
          "100%": { opacity: "0", transform: "translateY(-46px) scaleY(1.15)" },
        },
      },
      animation: {
        marquee: "marquee 60s linear infinite",
        steam: "steam 6s cubic-bezier(0.23, 1, 0.32, 1) infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

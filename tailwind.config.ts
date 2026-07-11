import type { Config } from "tailwindcss";

/**
 * OMEN brand tokens.
 * One bold color (omen lime) on a near-black, green-tinted field.
 * Use `omen` with restraint — it should read as signal, not decoration.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        omen: "#BFFF00", // neon accent — the one bold color
        void: "#0A0C08", // page background
        panel: "#12140E", // secondary panels
        moss: "#6E7A4E", // muted text — decorative/meta only (4.2:1 on void)
        sage: "#98A56F", // readable muted — body copy on dark (≥4.5:1 on void)
        bone: "#EDF2E2", // light text
      },
      fontFamily: {
        // Wired to next/font CSS variables in app/layout.tsx
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        // Neon glows, from whisper to signal
        "glow-sm": "0 0 12px 0 rgba(191, 255, 0, 0.15)",
        glow: "0 0 32px -4px rgba(191, 255, 0, 0.25)",
        "glow-lg": "0 0 80px -12px rgba(191, 255, 0, 0.35)",
      },
      letterSpacing: {
        widest2: "0.25em", // eyebrow / meta labels
      },
    },
  },
  plugins: [],
};

export default config;

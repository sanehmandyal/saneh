/** @type {import('tailwindcss').Config} */
// Colours are CSS variables (see src/index.css). To change the accent colour,
// edit --accent in index.css – nothing else needs to change.
const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: c("bg"),
        surface: c("surface"),
        ink: c("ink"),
        muted: c("muted"),
        line: c("line"),
        accent: c("accent"),
        "accent-fg": c("accent-fg"),
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgb(0 0 0 / .04), 0 8px 30px -12px rgb(0 0 0 / .25)",
        glow: "0 0 0 1px rgb(var(--accent) / .35), 0 10px 40px -10px rgb(var(--accent) / .35)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        nudge: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(6px)" } },
        blink: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0 } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        nudge: "nudge 1.6s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

import { NEUTRAL, ACCENT, ACCENT_SOFT, ON_ACCENT, DANGER, RADIUS, font } from "./src/tokens.js";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // De bestaande app is volledig inline gestyled; een globale reset zou die
  // stilletjes veranderen. De Tailwind-apps krijgen hun resets gescoped in index.css.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      // Dezelfde schaal als `C` in tokens.js: elk neutral-x in de apps is
      // daarmee een token, geen losse Tailwind-tint.
      colors: {
        neutral: NEUTRAL,
        accent: { DEFAULT: ACCENT, soft: ACCENT_SOFT, on: ON_ACCENT },
        danger: DANGER,
      },
      borderRadius: {
        lg: `${RADIUS.sm}px`,
        xl: `${RADIUS.md}px`,
        "2xl": `${RADIUS.lg}px`,
        "3xl": `${RADIUS.lg}px`,
      },
      fontFamily: { sans: [font] },
    },
  },
  plugins: [],
};

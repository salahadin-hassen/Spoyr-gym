import type { Config } from "tailwindcss";

/**
 * All colours resolve to CSS variables defined in app/globals.css so that
 * light/dark themes swap in one place. See DESIGN_SPEC.md for the source of each value.
 */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Landing (brand blue)
        blue: {
          900: v("blue-900"),
          800: v("blue-800"),
          600: v("blue-600"),
          500: v("blue-500"),
          300: v("blue-300"),
          100: v("blue-100"),
        },
        // Dashboard accents
        orange: {
          DEFAULT: v("orange"),
          soft: "var(--orange-soft)",
          strong: v("orange-strong"),
          ink: v("orange-ink"),
        },
        heart: { DEFAULT: v("heart"), ink: v("heart-ink") },
        steps: { DEFAULT: v("steps"), ink: v("steps-ink") },
        sleep: { DEFAULT: v("sleep"), ink: v("sleep-ink") },
        // Ink tiers
        ink: { DEFAULT: v("ink"), 2: v("ink-2"), 3: v("ink-3") },
        surface: { DEFAULT: v("surface"), 2: v("surface-2") },
        // Glass materials
        card: "var(--card)",
        window: "var(--window)",
        panel: "var(--panel)",
        rail: "var(--rail)",
        hairline: "var(--hairline)",
        "window-border": "var(--window-border)",
        "on-panel": { DEFAULT: "var(--on-panel)", 2: "var(--on-panel-2)" },
        "on-blue": { DEFAULT: "var(--on-blue)", 2: "var(--on-blue-2)" },
        "glass-blue": { DEFAULT: "var(--glass-blue)", border: "var(--glass-blue-border)" },
        tile: "var(--tile)",
        fill: { green: v("fill-green"), red: v("fill-red"), blue: v("fill-blue") },
        /* Text on the always-white progress card, independent of theme */
        "paper-ink": { DEFAULT: v("paper-ink"), 2: v("paper-ink-2") },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        mega: ["clamp(4rem, 11.7vw, 10.5rem)", { lineHeight: "0.86", letterSpacing: "-0.035em" }],
        "display-1": ["clamp(2.25rem, 4vw, 3.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-2": ["clamp(1.75rem, 2.6vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        greeting: ["clamp(1.5rem, 2vw, 1.875rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        stat: ["1.625rem", { lineHeight: "1", letterSpacing: "-0.02em" }],
        "stat-lg": ["2.125rem", { lineHeight: "1", letterSpacing: "-0.02em" }],
        caption: ["0.75rem", { lineHeight: "1.4" }],
        micro: ["0.6875rem", { lineHeight: "1.3" }],
      },
      spacing: {
        gutter: "var(--gutter)",
        card: "1.25rem",
        window: "1.5rem",
        nav: "4.5rem",
        rail: "4.5rem",
        browser: "3.25rem",
      },
      maxWidth: { shell: "86rem", prose: "34rem" },
      borderRadius: {
        window: "2rem",
        rail: "2.25rem",
        card: "1.25rem",
        tile: "1rem",
        chip: "0.625rem",
      },
      backdropBlur: { glass: "18px", window: "40px", panel: "30px" },
      boxShadow: {
        card: "0 1px 2px rgb(16 24 40 / 0.06), 0 8px 24px -12px rgb(16 24 40 / 0.18)",
        "card-hover": "0 2px 4px rgb(16 24 40 / 0.06), 0 16px 32px -12px rgb(16 24 40 / 0.28)",
        window: "inset 0 1px 0 rgb(255 255 255 / 0.55), 0 40px 80px -24px rgb(0 0 0 / 0.35)",
        glass: "inset 0 1px 0 rgb(255 255 255 / 0.25), 0 20px 40px -12px rgb(2 10 60 / 0.45)",
        cta: "0 10px 30px -8px rgb(var(--blue-500) / 0.7)",
        orange: "0 10px 24px -8px rgb(var(--orange) / 0.6)",
      },
      gridTemplateColumns: {
        dash: "minmax(0, 1fr) 25rem",
        "dash-row2": "minmax(0, 1.7fr) minmax(0, 1fr)",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      screens: { xs: "390px" },
    },
  },
  plugins: [],
};
export default config;

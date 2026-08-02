/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070a",
          900: "#070b10",
          800: "#0b1119",
          700: "#101826",
        },
        emerald: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        gold: {
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(16,185,129,.45)",
        gold: "0 0 40px -10px rgba(251,191,36,.45)",
        lux: "0 30px 80px -20px rgba(0,0,0,.7), 0 0 0 1px rgba(255,255,255,0.04) inset",
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(ellipse at top, rgba(16,185,129,0.15), transparent 60%)",
        "shine":
          "linear-gradient(120deg, transparent 30%, rgba(251,191,36,.12) 50%, transparent 70%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        pulseGlow: {
          "0%,100%": { opacity: 0.6 },
          "50%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(20px,-10px)" },
          "100%": { transform: "translate(0,0)" },
        },
        typing: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "50%": { borderColor: "transparent" },
        },
        ray: {
          "0%": { transform: "rotate(0deg) translateY(-10%)", opacity: 0.2 },
          "50%": { opacity: 0.5 },
          "100%": { transform: "rotate(360deg) translateY(-10%)", opacity: 0.2 },
        },
        rise: {
          "0%": { transform: "translateY(20px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseGlow: "pulseGlow 3s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        spinSlow: "spinSlow 40s linear infinite",
        drift: "drift 14s ease-in-out infinite",
        ray: "ray 30s linear infinite",
        rise: "rise .8s ease-out both",
      },
    },
  },
  plugins: [],
};

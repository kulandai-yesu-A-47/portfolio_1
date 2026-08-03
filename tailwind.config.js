/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F1320",
        panel: "#171B2C",
        panelAlt: "#1D2236",
        edge: "#2A2F45",
        muted: "#8B90A8",
        ivory: "#E9EAF2",
        gold: "#F5C244",
        violet: "#B980F0",
        mint: "#3ED9A6",
        coral: "#E5636F",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: 1 },
          "50%, 100%": { opacity: 0 },
        },
      },
      animation: {
        blink: "blink 1.1s step-end infinite",
      },
      backgroundImage: {
        'multi-galaxy': 'linear-gradient(to bottom right, black, #4c1d95, #6b7280, #1e3a8a)',
      },
      boxShadow: {
        'center-emerald': '0 0 3px 0.2px rgba(16,15,129,0.7)',
      },
    }
  },

  plugins: [],
}

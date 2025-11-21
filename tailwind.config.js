/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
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


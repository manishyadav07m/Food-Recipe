/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#09090b", // zinc-950
        darkCard: "rgba(255, 255, 255, 0.03)",
        primary: "#38bdf8", // sky-400
        secondary: "#818cf8", // indigo-400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(56, 189, 248, 0.15)',
        glowLg: '0 0 40px rgba(56, 189, 248, 0.25)',
      }
    },
  },
  plugins: [],
}
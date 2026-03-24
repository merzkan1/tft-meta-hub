/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0a0a0a',       // TFT Academy body background
          surface: '#0b0d0f',    // TFT Academy card surface
        },
        text: {
          main: '#ffffff',
          muted: '#8a8a8a',
        },
        tier: {
          s: '#ff4e50', // S-Tier Neon Red
          a: '#ff9f43', // A-Tier Neon Orange
          b: '#feca57', // B-Tier Neon Yellow
          c: '#1dd1a1', // C-Tier Neon Green
          x: '#00d2d3', // X-Tier Neon Cyan
        },
        accent: {
          primary: '#ffca28', // General gold/yellow accent from TFT Academy logo
        },
        alert: {
          danger: '#ef8b67',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

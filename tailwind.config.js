/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090b0a',
        paper: '#f3f0e8',
        mint: '#a6f4c5',
        emerald: '#22c55e',
        sand: '#d8c9ad',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        glow: '0 0 80px rgba(34, 197, 94, 0.14)',
      },
    },
  },
  plugins: [],
}

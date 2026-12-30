/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#0B1120',
        parchment: '#F8F4EC',
        gold: '#D4A373',
        mahogany: '#4A1D1F'
      }
    }
  },
  plugins: []
};
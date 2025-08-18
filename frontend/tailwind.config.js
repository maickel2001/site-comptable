/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        deep: '#0f172a',
        silver: '#cbd5e1',
        accent: '#f97316'
      },
      boxShadow: {
        glow: '0 0 20px rgba(249, 115, 22, 0.25)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}


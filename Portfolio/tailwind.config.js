/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#01161e',
          accent: '#124559',
          light: '#cbd5e1', // slate-300 for text
        }
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        gold:         '#C9A96E',
        ivory:        '#F9F5EE',
        'site-black': '#0A0A0A',
      },
      fontFamily: {
        heading: ["'Cormorant Garamond'", 'serif'],
        body:    ["'Inter'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}

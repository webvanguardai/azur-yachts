/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020810',
          900: '#050F1A',
          800: '#0A1628',
          700: '#0F2035',
          600: '#162D4A',
        },
        gold: {
          DEFAULT: '#C9A96E',
          light: '#D4B896',
          dark: '#A88B4A',
          muted: '#8A7550',
        },
        champagne: '#D4B896',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

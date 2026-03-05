/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#e40f07',
          'red-dark': '#c8332d',
          'red-light': '#ff2a21',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e8e8e8',
          300: '#d0d0d0',
          400: '#a0a0a0',
          500: '#707070',
          600: '#505050',
          700: '#333333',
          800: '#1a1a1a',
          900: '#0d0d0d',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Barlow', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Barlow Condensed', 'sans-serif'],
      },
      boxShadow: {
        'red': '0 0 24px rgba(228, 15, 7, 0.30)',
        'red-sm': '0 0 12px rgba(228, 15, 7, 0.20)',
        'red-lg': '0 0 48px rgba(228, 15, 7, 0.40)',
        'card': '0 2px 16px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.14)',
      },
    },
  },
  plugins: [],
}

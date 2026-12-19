/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#174A70', dark: '#0F3652', light: '#2A6794' },
        forest: { DEFAULT: '#239B62', dark: '#1B7D4E', light: '#E6F5EE' },
        mist: '#F1F7FC',
        saffron: { DEFAULT: '#E9A23B', dark: '#C98618', light: '#FDF3E1' },
        ink: '#303943',
        muted: '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Oriya"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        odia: ['"Noto Sans Oriya"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,74,112,.06), 0 6px 20px rgba(23,74,112,.08)',
        lift: '0 2px 4px rgba(23,74,112,.08), 0 14px 32px rgba(23,74,112,.14)',
      },
      screens: { xs: '380px' },
    },
  },
  plugins: [],
}

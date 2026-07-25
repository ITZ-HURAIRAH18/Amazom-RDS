/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        page: '#f2efe9',
        surface: '#ffffff',
        primary: '#2c2c2c',
        secondary: '#7a7a7a',
        border: '#e5e1da',
        accent: '#5c7a5c',
        'accent-hover': '#4a624a',
        'accent-light': '#e8ede8',
        error: '#b8544a',
      },
      boxShadow: {
        card: '0 1px 3px rgba(44, 44, 44, 0.06), 0 1px 2px rgba(44, 44, 44, 0.04)',
        elevated: '0 4px 12px rgba(44, 44, 44, 0.08)',
      },
    },
  },
  plugins: [],
};
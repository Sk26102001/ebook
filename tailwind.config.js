/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        serif: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecdd9',
          300: '#fda4bc',
          400: '#fb7196',
          500: '#f43f70',
          600: '#e11d58',
          700: '#be1245',
          800: '#9f123d',
          900: '#881337',
        },
        aqua: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
        sunny: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
        },
        indigoPro: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        }
      },
      spacing: {
        '13': '3.25rem',
        '68': '17rem',
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'xs': '0 2px 6px 0 rgba(15, 23, 42, 0.05)',
        'card': '0 6px 20px -4px rgba(14, 116, 144, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 16px 32px -8px rgba(14, 116, 144, 0.16), 0 6px 14px -2px rgba(244, 63, 112, 0.10)',
        'book': '5px 10px 24px -3px rgba(15, 23, 42, 0.22)',
      }
    },
  },
  plugins: [],
}

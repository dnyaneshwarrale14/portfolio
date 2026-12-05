/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B365D',
          50: '#EEF2F8',
          100: '#D9E2EF',
          200: '#B4C6DF',
          300: '#89A5CC',
          400: '#5C80B3',
          500: '#355A8E',
          600: '#1B365D',
          700: '#152A49',
          800: '#102037',
          900: '#0A1525',
        },
        gold: {
          DEFAULT: '#C5A059',
          50: '#FAF6ED',
          100: '#F3EAD5',
          200: '#E7D4AB',
          300: '#D9BC7F',
          400: '#C5A059',
          500: '#B0893F',
          600: '#8F6D2F',
        },
        surface: {
          light: '#F8F9FA',
          card: '#FFFFFF',
          dark: '#0B1320',
          darkCard: '#111C2E',
        },
        ink: {
          DEFAULT: '#333333',
          muted: '#5A6577',
          light: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(27, 54, 93, 0.06), 0 1px 2px rgba(27, 54, 93, 0.04)',
        elevated: '0 12px 32px -8px rgba(27, 54, 93, 0.12), 0 4px 12px -4px rgba(27, 54, 93, 0.06)',
        gold: '0 8px 24px -6px rgba(197, 160, 89, 0.35)',
      },
    },
  },
  plugins: [],
};

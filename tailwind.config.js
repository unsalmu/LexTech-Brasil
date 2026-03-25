/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F4FD',
          100: '#D1E9FB',
          200: '#A3D3F7',
          300: '#75BDF3',
          400: '#47A7EF',
          500: '#1B4F72',
          600: '#174460',
          700: '#12394F',
          800: '#0E2D3D',
          900: '#09222C',
        },
        success: '#27AE60',
        danger: '#E74C3C',
        warning: '#F39C12',
        streak: '#FF6B35',
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};

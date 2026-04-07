/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f7f2',
          100: '#dae8d9',
          200: '#b6d2b2',
          300: '#89b382',
          400: '#5e9158',
          500: '#416f3d',
          600: '#345831',
          700: '#2a4628',
          800: '#233822',
          900: '#1d2f1d',
        },
        sand: '#f7f4ed',
        ink: '#101512',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      borderRadius: {
        xl: '24px',
      },
    },
  },
  plugins: [],
};

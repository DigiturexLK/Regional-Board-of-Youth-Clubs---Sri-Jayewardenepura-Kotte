/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', '"Noto Sans Sinhala"', 'system-ui', 'sans-serif'],
      },
      // Based on the National Youth Services Council site (nysc.lk).
      colors: {
        // White text needs 600 or darker to stay readable.
        brand: {
          50: '#FFF0F3',
          100: '#FFE0E6',
          200: '#FFC7D2',
          400: '#FF6B87',
          500: '#FF1949',
          600: '#DE0A37',
          700: '#B80A30',
        },
        navy: {
          100: '#E3E8F4',
          200: '#C5CEE5',
          700: '#2E4075',
          800: '#243360',
          900: '#18234A',
        },
        sun: {
          400: '#FFB748',
          500: '#FEA116',
        },
      },
    },
  },
  plugins: [],
};

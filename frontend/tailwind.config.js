/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8',
          100: '#d9e2f0',
          200: '#b3c5e1',
          300: '#8da8d2',
          400: '#678bc3',
          500: '#416eb4',
          600: '#335890',
          700: '#254270',
          800: '#0A2342',
          900: '#051428',
        },
        accent: {
          50: '#fef9f0',
          100: '#fdf1e1',
          200: '#fce3c3',
          300: '#fad5a5',
          400: '#f8c787',
          500: '#f6b969',
          600: '#d6952e',
          700: '#b67923',
          800: '#965d18',
          900: '#76410d',
          gold: '#C9A84C',
        },
        surface: '#F8F9FA',
        text: '#1A1A2E',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

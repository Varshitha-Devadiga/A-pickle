/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EC',
        'cream-warm': '#FDEFD9',
        turmeric: '#F4A922',
        'turmeric-dark': '#D48806',
        chilli: '#C83226',
        'chilli-deep': '#8E1D15',
        bananaleaf: '#2D6A3E',
        'bananaleaf-light': '#4C8B5B',
        tamarind: '#4A2511',
        brass: '#C99738',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive', 'sans-serif'],
        kannada: ['"Noto Sans Kannada"', '"Baloo 2"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 14px 36px -10px rgba(74, 37, 17, 0.14)',
        jar: '0 20px 50px -8px rgba(200, 50, 38, 0.35)',
      },
    },
  },
  plugins: [],
};

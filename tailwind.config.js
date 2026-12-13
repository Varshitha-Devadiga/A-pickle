/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0907',
        espresso: '#16100C',
        cocoa: '#221812',
        cream: '#F8F1E5',
        'cream-muted': '#D5C6B0',
        turmeric: '#E5A93B',
        'turmeric-deep': '#B87B14',
        chilli: '#C23B2B',
        'chilli-deep': '#8F2114',
        olive: '#4D7C52',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        kannada: ['"Noto Sans Kannada"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cinematic: '0 24px 60px -15px rgba(0, 0, 0, 0.75)',
        glow: '0 0 45px -10px rgba(229, 169, 59, 0.3)',
      },
    },
  },
  plugins: [],
};

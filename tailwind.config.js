/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Zodiak"', '"Georgia"', '"Times New Roman"', 'serif'],
        read: ['"Zodiak"', '"Georgia"', '"Times New Roman"', 'serif'],
        ui: ['"General Sans"', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        cream: 'var(--cream)',
        noir: 'var(--black)',
        soot: 'var(--soot)',
        amber: 'var(--amber)',
        bone: 'var(--bone)',
        wall: 'var(--wall)',
        signal: 'var(--signal)',
      },
    },
  },
  plugins: [],
};


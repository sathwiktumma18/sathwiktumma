/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#0A0908',
        surface: '#13110F',
        elevated: '#1B1815',
        bone: '#F4EFE6',
        stone: '#ABA398',
        copper: '#E86F2C',
        amber: '#F59E0B',
        glacier: '#7FA3B8',
      },
    },
  },
  plugins: [],
};

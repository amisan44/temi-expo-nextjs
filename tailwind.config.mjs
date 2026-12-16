/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        temi: {
          dark: '#404041',
          darker: '#2b2b2c',
          gold: '#ffc808',
          goldLight: '#ffe169',
          goldDeep: '#e0ad00',
          surface: '#f8f9fb',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 20px 50px -12px rgba(64, 64, 65, 0.08), inset 0 1px 1px rgba(255, 255, 255, 0.9)',
        'glass-hover':
          '0 28px 60px -12px rgba(64, 64, 65, 0.14), 0 0 0 1px rgba(255, 200, 8, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.95)',
        gold: '0 14px 34px -6px rgba(255, 200, 8, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;

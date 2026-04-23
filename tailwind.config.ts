import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neonBlue: '#4dd7ff',
        neonPurple: '#9b6dff',
        deepBlack: '#070912'
      },
      boxShadow: {
        glow: '0 0 30px rgba(77, 215, 255, 0.35)'
      }
    }
  },
  plugins: []
};

export default config;

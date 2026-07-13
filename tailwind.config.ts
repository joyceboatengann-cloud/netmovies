import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'netflix-black': '#141414',
        'netflix-red': '#E50914',
      },
    },
  },
  plugins: [],
};

export default config;

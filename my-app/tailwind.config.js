/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          ground: '#11100E',
          surface: '#181613',
          hover: '#211E1A',
          ink: '#ECE7DD',
          muted: '#A8A095',
          dim: '#928A7F',
        },
        spot: {
          vermilion: '#F05A36',
          'vermilion-hover': '#FF6F4D',
          sage: '#7CA39C',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

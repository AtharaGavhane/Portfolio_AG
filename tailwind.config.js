/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        void: '#05060C',
        midnight: '#0B1020',
        snow: '#F5F7FF',
      },
      boxShadow: {
        glow: '0 0 36px -6px var(--glow-1)',
        'glow-violet': '0 0 40px -8px var(--glow-2)',
      },
    },
  },
  plugins: [],
};

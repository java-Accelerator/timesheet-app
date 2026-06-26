import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e3f2fd',
          100: '#bbdefb',
          200: '#90caf9',
          300: '#64b5f6',
          400: '#42a5f5',
          500: '#1976d2',
          600: '#1565c0',
          700: '#0d47a1',
          800: '#0a3a8a',
          900: '#062a6e',
        },
        earning: {
          light: '#fff3e0',
          main: '#ff9800',
          dark: '#e65100',
        },
        shift: {
          day: '#1976d2',
          early: '#43a047',
          mid: '#ff9800',
          night: '#7b1fa2',
        },
      },
      fontSize: {
        'earning-xl': ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        'earning-lg': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }],
        'earning-md': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
      },
      spacing: {
        'safe-bottom': 'env(safe-area-inset-bottom, 0px)',
        'safe-top': 'env(safe-area-inset-top, 0px)',
      },
    },
  },
  plugins: [],
} satisfies Config;

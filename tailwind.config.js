/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,ts,html}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#070a0f',
        'bg-soft': '#0a0e15',
        panel: '#0e141d',
        'panel-2': '#121a24',
        border: '#1d2733',
        'border-strong': '#2b3a4c',
        text: '#e9eff7',
        muted: '#96a6ba',
        faint: '#8fa0b6',
        accent: '#5bc8f2',
        'accent-dim': 'rgba(91, 200, 242, 0.12)',
        warm: '#eeb264',
        ok: '#4ade80',
        warn: '#f0b45f',
        danger: '#f87171',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        mono: ['ui-monospace', '"Cascadia Mono"', '"SF Mono"', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '14px',
      },
      spacing: {
        'maxw': '1140px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

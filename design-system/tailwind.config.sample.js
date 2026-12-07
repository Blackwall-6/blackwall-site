// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        blackwall: {
          void: '#080808',
          carbon: '#121212',
          gray: '#1E1E1E',
          red: '#E50914',
          neon: '#FF1F29',
          ash: '#8E8E93',
          white: '#F2F2F7',
        },
        signal: {
          cyan: '#22D3EE',
          amber: '#FBBF24',
          magenta: '#E879F9',
          violet: '#8B5CF6',
          green: '#4ADE80',
          red: '#F87171',
        },
        status: {
          done: '#22D3EE',
          active: '#FBBF24',
          blocked: '#E879F9',
          queued: '#A1A1AA',
          pass: '#4ADE80',
          fail: '#F87171',
        }
      },
      fontFamily: {
        display: ['Orbitron', 'Share Tech Mono', 'monospace'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius)',
        lg: 'var(--radius-lg)',
        pill: 'var(--radius-pill)',
      },
      boxShadow: {
        'glow-red': '0 0 10px #E50914, 0 0 25px rgba(229, 9, 20, 0.4)',
        'flicker-neon': '0 0 15px #FF1F29, 0 0 35px rgba(255, 31, 41, 0.6)',
      }
    }
  }
}
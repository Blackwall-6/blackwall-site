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
        }
      },
      fontFamily: {
        display: ['Orbitron', 'Share Tech Mono', 'monospace'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glow-red': '0 0 10px #E50914, 0 0 25px rgba(229, 9, 20, 0.4)',
        'flicker-neon': '0 0 15px #FF1F29, 0 0 35px rgba(255, 31, 41, 0.6)',
      }
    }
  }
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        'none': '0',
      },
      colors: {
        'retro-green': '#10b981',
        'retro-amber': '#f59e0b',
        'retro-red': '#ef4444',
        'retro-blue': '#3b82f6',
        'retro-purple': '#8b5cf6',
        'retro-bg': '#f8fafc',
        'retro-panel': '#ffffff',
        'retro-border': '#d1d5db',
      },
      fontFamily: {
        'mono': ['Courier New', 'monospace'],
        'retro': ['VT323', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        glow: {
          '0%': { textShadow: '0 0 5px #00ff00' },
          '100%': { textShadow: '0 0 20px #00ff00, 0 0 30px #00ff00' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}

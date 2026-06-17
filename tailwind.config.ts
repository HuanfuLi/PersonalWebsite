import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Local Runtime palette — warm near-black, bone, honey amber
        ink: '#0E0D0B',
        surface: '#18150F',
        'surface-2': '#1F1B12',
        line: '#2A271C',
        text: '#E9E3D5',
        muted: '#8C8473',
        signal: '#F2A33C',
        'signal-dim': '#6B5A38',
        ok: '#9DBF7A',
      },
      fontFamily: {
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
        sans: ['var(--font-plex-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        'reveal-up': 'reveal-up 0.5s ease-out both',
        blink: 'blink 1.1s step-end infinite',
        'pulse-dot': 'pulse-dot 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config

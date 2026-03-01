import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        eveagle: {
          bg: '#0B0B0D',
          'bg-secondary': '#141419',
          'bg-tertiary': '#1a1a1f',
          accent: '#FF4D2E',
          'accent-glow': 'rgba(255, 77, 46, 0.15)',
          text: '#F4F4F5',
          'text-muted': '#A6A6AA',
          'text-subtle': '#55555a',
        },
      },
      backgroundColor: {
        eveagle: {
          bg: '#0B0B0D',
          'bg-secondary': '#141419',
          'bg-tertiary': '#1a1a1f',
        },
      },
      borderColor: {
        eveagle: 'rgba(255, 255, 255, 0.06)',
        'eveagle-border': 'rgba(255, 255, 255, 0.06)',
        'eveagle-hover': 'rgba(255, 255, 255, 0.12)',
        'eveagle-accent/30': 'rgba(255, 77, 46, 0.3)',
        'eveagle-accent/50': 'rgba(255, 77, 46, 0.5)',
      },
      fontFamily: {
        display: ['var(--font-sora)', 'Sora', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        mono: ['var(--font-mono)', 'IBM Plex Mono', 'monospace'],
        zentry: ['Zentry', 'sans-serif'],
        general: ['General Sans', 'sans-serif'],
        'circular-web': ['circular-web', 'sans-serif'],
        'robert-regular': ['robert-regular', 'sans-serif'],
        'robert-medium': ['robert-medium', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        cinematic: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
        accent: '0 4px 24px rgba(255, 77, 46, 0.25)',
        'accent-hover': '0 12px 40px rgba(255, 77, 46, 0.35)',
      },
      textShadow: {
        DEFAULT: '0 2px 4px rgba(0, 0, 0, 0.5)',
        lg: '0 4px 8px rgba(0, 0, 0, 0.6)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 60s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // StillSpoke Sacred Naturalism + Afrofuturist Palette
        soil: '#1a1208',        // Deep forest floor — primary dark
        moss: '#2d3d2a',        // Deep moss — secondary dark
        forest: '#1b3d26',      // Logo circle forest green
        canopy: '#3d5235',      // Forest canopy
        sage: '#5c7a51',        // Sage — mid tone
        meadow: '#8fab7e',      // Light meadow green
        mist: '#d4e8d0',        // Soft morning mist
        cream: '#f5f0e8',       // Warm parchment cream
        ochre: '#c4902a',       // Golden ochre — accent
        amber: '#e8a845',       // Warm amber
        dusk: '#6b5b4e',        // Dusk earth brown
        stone: '#a89a8a',       // Warm stone
        sky: '#b8d4e8',         // Clear sky
        water: '#4a7c9e',       // Deep water blue
        // Afrofuturist cosmic palette
        cosmic: '#18103a',      // Deep cosmic indigo — night sky
        nebula: '#6020c0',      // Violet nebula
        ember: '#7a3c10',       // Ancestral fire ember
        terracotta: '#d04810',  // African sunset
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        '8xl': ['6rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
        '9xl': ['8rem', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '36': '9rem',
        '42': '10.5rem',
        '50': '12.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '3rem',
      },
      animation: {
        'breath': 'breath 6s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'drift': 'drift 20s linear infinite',
        'fade-up': 'fadeUp 1.2s ease-out forwards',
        'reveal': 'reveal 1.5s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        breath: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.04)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        drift: {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '33%': { transform: 'translateX(20px) translateY(-10px)' },
          '66%': { transform: 'translateX(-10px) translateY(10px)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        reveal: {
          '0%': { opacity: '0', clipPath: 'inset(20% 0 80% 0)' },
          '100%': { opacity: '1', clipPath: 'inset(0% 0 0% 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'noise': "url('/noise.svg')",
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config

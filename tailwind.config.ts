/** @type {import('tailwindcss').Config} */

module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],

  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/stories/**/*.{mdx,tsx}',
  ],
  theme: {
    extend: {
      // The whole site uses these five sizes and nothing else.
      fontSize: {
        meta: ['0.875rem', { lineHeight: '1.5' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        lead: ['1.25rem', { lineHeight: '1.5' }],
        title: ['2.125rem', { lineHeight: '1.1' }],
        display: ['clamp(2.5rem, 2rem + 2vw, 3.25rem)', { lineHeight: '1.05' }],
      },
      gridTemplateColumns: {
        default: 'minmax(200px, 300px) 1fr minmax(200px, 300px)',
        'section-1': '200px 1fr',
        'section-content': '1fr 275px',
      },
      maxWidth: {
        page: '76rem',
      },
      gridTemplateRows: {
        'stories-docs': '5.5rem 1fr',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
        hand: ['var(--font-hand)'],
      },
      animation: {
        'scroll-left': 'scroll 10s linear infinite',
      },
      colors: {
        paper: {
          DEFAULT: 'hsl(var(--paper) / <alpha-value>)',
          card: 'hsl(var(--paper-card) / <alpha-value>)',
          tab: 'hsl(var(--paper-tab) / <alpha-value>)',
          desk: 'hsl(var(--paper-desk) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
          soft: 'hsl(var(--ink-soft) / <alpha-value>)',
          subtle: 'hsl(var(--ink-subtle) / <alpha-value>)',
        },
        line: 'hsl(var(--line) / <alpha-value>)',
        pen: {
          DEFAULT: 'hsl(var(--pen) / <alpha-value>)',
          soft: 'hsl(var(--pen) / 0.12)',
        },
        signal: 'hsl(var(--signal) / <alpha-value>)',
        celestial: {
          500: 'hsl(var(--celestial-500))',
        },
        red: {
          300: 'hsl(var(--red-300))',
        },
        blue: {
          700: 'hsl(var(--blue-700))',
        },
        amethyst: {
          400: 'hsl(var(--amethyst-400))',
        },
        ice: {
          300: 'hsl(var(--ice-300))',
        },
        gray: {
          400: 'hsl(var(--gray-400))',
          900: 'hsl(var(--gray-900))',
        },
        green: {
          200: 'hsl(var(--green-200))',
          300: 'hsl(var(--green-300))',
        },
        zinc: {
          400: 'hsl(var(--zinc-400))',
        },
        slate: {
          500: 'hsl(var(--slate-500))',
          600: 'hsl(var(--slate-600))',
        },
        neutral: {
          800: 'hsl(var(--neutral-800))',
          950: 'hsl(var(--neutral-950))',
        },
        stone: {
          900: 'hsl(var(--stone-900))',
        },
        rose: {
          200: 'hsl(var(--rose-200))',
          250: 'hsl(var(--rose-250))',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          'blue-300': 'hsl(var(--secondary-blue-300))',
          'neutral-300': 'hsl(var(--secondary-neutral-300))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
      },
      borderRadius: {
        xl: `calc(var(--radius) + 4px)`,
        lg: `var(--radius)`,
        md: `calc(var(--radius) - 2px)`,
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        scroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - 1rem))' },
        },
      },
    },
  },

  plugins: [require('tailwindcss-animated')],
}

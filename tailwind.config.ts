import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ── Font families (reference CSS vars injected by next/font) ──
      fontFamily: {
        display: ['var(--font-display)', 'Times New Roman', 'serif'],
        brand:   ['var(--font-brand)',   'Cormorant Garamond', 'serif'],
        body:    ['var(--font-body)',     'ui-sans-serif', 'system-ui', 'sans-serif'],
      },

      // ── Color tokens (reference CSS custom properties for theme-switching) ──
      colors: {
        primary: {
          DEFAULT: 'var(--tn-primary)',
          hover:   'var(--tn-primary-hover)',
          press:   'var(--tn-primary-press)',
          // Static scale for component variants that don't change with palette
          50:  '#F5F1ED',
          100: '#EBE3D9',
          200: '#D4C9B5',
          300: '#C9A87E',
          400: '#A48560',
          500: '#8B6B43',
          600: '#6F532F',
          700: '#5A4327',
          800: '#453420',
          900: '#2A2520',
        },
        accent: {
          DEFAULT: 'var(--tn-accent)',
          soft:    'var(--tn-accent-soft)',
        },
        bg: {
          page:     'var(--tn-bg-page)',
          surface:  'var(--tn-bg-surface)',
          elevated: 'var(--tn-bg-elevated)',
        },
        fg: {
          1: 'var(--tn-fg-1)',
          2: 'var(--tn-fg-2)',
          3: 'var(--tn-fg-3)',
        },
        border: {
          DEFAULT: 'var(--tn-border)',
          strong:  'var(--tn-border-strong)',
        },
        danger:  'var(--tn-danger)',
        success: 'var(--tn-success)',
      },

      // ── Type scale (px / line-height per IMPLEMENTATION_GUIDE.md §1.3) ──
      fontSize: {
        'hero':        ['88px',  { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-xl':  ['64px',  { lineHeight: '1.05', letterSpacing: '-0.01em' }],
        'display-lg':  ['40px',  { lineHeight: '1.1',  letterSpacing: '-0.01em' }],
        'display-md':  ['32px',  { lineHeight: '1.1',  letterSpacing: '-0.005em' }],
        'display-sm':  ['28px',  { lineHeight: '1.2',  letterSpacing: '-0.005em' }],
        'display-xs':  ['22px',  { lineHeight: '1.2',  letterSpacing: '0' }],
        'body-lg':     ['18px',  { lineHeight: '1.5',  letterSpacing: '0.01em' }],
        'body-md':     ['16px',  { lineHeight: '1.6',  letterSpacing: '0.01em' }],
        'body-sm':     ['14px',  { lineHeight: '1.5',  letterSpacing: '0.01em' }],
        'body-xs':     ['12px',  { lineHeight: '1.4',  letterSpacing: '0.01em' }],
      },

      // ── Spacing (4px grid) ──
      spacing: {
        '0':  '0',
        '1':  '4px',
        '2':  '8px',
        '3':  '12px',
        '4':  '16px',
        '5':  '20px',
        '6':  '24px',
        '8':  '32px',
        '10': '40px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '20': '80px',
        '30': '120px',
      },

      // ── Border radius — editorial fashion: sharp corners ──
      borderRadius: {
        'none':   '0px',
        'button': '2px',   // buttons, inputs, badges
        'card':   '0px',   // product cards, panels
        'pill':   '9999px',
        'circle': '50%',
      },

      // ── Shadows (minimal — hệ thống dùng surface hierarchy, không dùng shadow) ──
      boxShadow: {
        'none':          'none',
        'sticky-mobile': '0 -8px 24px rgba(0, 0, 0, 0.06)',
        'dropdown':      '0 8px 28px rgba(0, 0, 0, 0.18)',
      },

      // ── Motion ──
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.2, 0, 0, 1)',
      },
      transitionDuration: {
        fast:   '180ms',
        normal: '300ms',
        slow:   '600ms',
      },

      // ── Aspect ratios ──
      aspectRatio: {
        '3/4': '3 / 4',
        '1':   '1 / 1',
      },
    },
  },
  plugins: [],
};

export default config;

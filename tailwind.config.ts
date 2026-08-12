import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-app': 'var(--bg-app)',
        'bg-surface': 'var(--bg-surface)',
        'bg-inverse': 'var(--bg-inverse)',
        'bg-overlay': 'var(--bg-overlay)',
        'bg-frosted': 'var(--bg-frosted)',
        'brand-primary': 'var(--brand-primary)',
        'brand-primary-soft': 'var(--brand-primary-soft)',
        'accent-lime': 'var(--accent-lime)',
        'accent-coral': 'var(--accent-coral)',
        'accent-teal': 'var(--accent-teal)',
        'accent-amber': 'var(--accent-amber)',
        danger: 'var(--danger)',
        'danger-soft': 'var(--danger-soft)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-inverse': 'var(--text-inverse)',
        'text-on-accent': 'var(--text-on-accent)',
        'border-hairline': 'var(--border-hairline)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        raised: 'var(--shadow-raised)',
      },
      fontSize: {
        /* Figma Heading/H2-3 — Cascadia Mono hero numerals */
        'display-hero': [
          'var(--display-hero)',
          { fontWeight: '300', lineHeight: '1', fontFamily: 'var(--font-family-display)' },
        ],
        /* Figma Heading/H2-3 — Cascadia Mono section numerals (description-card) */
        'display-section': [
          'var(--display-section)',
          { fontWeight: '400', lineHeight: '1', fontFamily: 'var(--font-family-display)' },
        ],
        display: ['var(--display)', { fontWeight: '700', letterSpacing: '-0.02em' }],
        /* Figma Heading/H2-2 — Inter 32 Bold */
        'heading-xl': ['var(--heading-xl)', { fontWeight: '700' }],
        /* Figma Heading/H3 — Inter 24 Bold */
        'heading-lg': ['var(--heading-lg)', { fontWeight: '700' }],
        /* Figma Heading/H4-2 — Inter 20 Semi Bold */
        'heading-md': ['var(--heading-md)', { fontWeight: '600' }],
        /* Figma Heading/H4 — Amazon Ember Mono 20 Regular */
        'heading-md-mono': [
          'var(--heading-md-mono)',
          { fontWeight: '400', fontFamily: 'var(--font-family-mono)' },
        ],
        /* Figma Label/Larg — Amazon Ember Mono 24 Bold */
        'label-lg': [
          'var(--label-lg)',
          { fontWeight: '700', fontFamily: 'var(--font-family-mono)' },
        ],
        /* Figma Body/Large-inter — Inter 16 Regular */
        'body-lg': ['var(--body-lg)', { fontWeight: '400' }],
        /* Figma Body/Large — Amazon Ember Mono 16 Regular */
        'body-lg-mono': [
          'var(--body-lg-mono)',
          { fontWeight: '400', fontFamily: 'var(--font-family-mono)' },
        ],
        'body-md': ['var(--body-md)', { fontWeight: '400' }],
        /* Figma Body/Regular-inter — Inter 12 Regular */
        'body-sm': ['var(--body-sm)', { fontWeight: '400' }],
        /* Figma Body/Regular — Amazon Ember Mono 12 Regular */
        'body-sm-mono': [
          'var(--body-sm-mono)',
          { fontWeight: '400', fontFamily: 'var(--font-family-mono)' },
        ],
        'body-xs': ['var(--body-xs)', { fontWeight: '500' }],
      },
      spacing: {
        // Named spacing tokens. In Tailwind v4 these ALSO feed w-*/max-w-*/min-w-*
        // unless maxWidth/minWidth below pin container sizes for the same keys.
        xs: 'var(--spacing-xs)',
        sm: 'var(--spacing-sm)',
        md: 'var(--spacing-md)',
        lg: 'var(--spacing-lg)',
        xl: 'var(--spacing-xl)',
        '2xl': 'var(--spacing-2xl)',
      },
      // Pin container widths so max-w-md ≠ spacing md (16px). See .cursor/rules/tailwind-tokens.mdc
      maxWidth: {
        form: '400px',
        xs: '20rem',
        sm: '24rem',
        md: '28rem',
        lg: '32rem',
        xl: '36rem',
        '2xl': '42rem',
        '3xl': '48rem',
        '7xl': '80rem',
      },
      minWidth: {
        xs: '20rem',
        sm: '24rem',
        md: '28rem',
        lg: '32rem',
        xl: '36rem',
      },
      borderRadius: {
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        l: 'var(--radius-l)',
        m: 'var(--radius-m)',
        full: 'var(--radius-full)',
      },
      fontFamily: {
        sans: ['var(--font-family)'],
        mono: ['var(--font-family-mono)'],
        display: ['var(--font-family-display)'],
      },
      transitionDuration: {
        fast: '120ms',
        base: '200ms',
        slow: '320ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
        'ease-in-out': 'ease-in-out',
      },
    },
  },
  plugins: [],
};

export default config;

/** @type {import('tailwindcss').Config} */
// SSAP design tokens (docs/design/01-DESIGN-SYSTEM.md) expressed as Tailwind theme.
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EFF4FF', 100: '#DBE6FE', 200: '#BFD3FE', 300: '#93B4FD', 400: '#608DFA',
          500: '#3B6EF6', 600: '#2563EB', 700: '#1D4FD0', 800: '#1E45A8', 900: '#1E3A85',
          DEFAULT: '#2563EB',
        },
        secondary: {
          50: '#F5F1FE', 100: '#EBE2FD', 200: '#D9C8FB', 300: '#BFA1F7', 400: '#A274F1',
          500: '#8B53EC', 600: '#7C3AED', 700: '#6A28C9', 800: '#5A22A6', 900: '#4A1D86',
          DEFAULT: '#7C3AED',
        },
        accent: {
          50: '#ECFEFF', 100: '#CFF9FE', 200: '#A4F1FC', 300: '#66E4F9', 400: '#22CEEC',
          500: '#06B6D4', 600: '#0894B3', 700: '#0E7490', 800: '#155E75', 900: '#164E63',
          DEFAULT: '#06B6D4',
        },
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        // SCOPE crimson accent (sidebar workspace pill + active nav)
        crimson: { DEFAULT: '#a01f3c', 500: '#c92a4a', 600: '#a01f3c', 700: '#7a1730' },
        // Admin / dark surfaces — navy blue (SCOPE), NOT black.
        ink: {
          base: '#142250', surface: '#1b2c66', elevated: '#23397e',
          line: '#324391', hi: '#eaf0ff', mid: '#a6b3dd', lo: '#7080b4',
        },
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { xs: '8px', sm: '12px', md: '16px', lg: '22px', xl: '28px' },
      boxShadow: {
        e1: '0 1px 2px rgba(15,23,42,.06), 0 1px 3px rgba(15,23,42,.04)',
        e2: '0 8px 28px rgba(15,23,42,.08)',
        e3: '0 20px 50px rgba(15,23,42,.14)',
        brand: '0 12px 30px rgba(37,71,235,.28)',
        glow: '0 0 0 4px rgba(37,71,235,.15)',
      },
      backgroundImage: {
        // SCOPE royal-blue → navy (no violet, no black)
        'grad-brand': 'linear-gradient(135deg,#2f49c0,#1a2a73)',
        'grad-navy': 'linear-gradient(160deg,#3a5bd0 0%,#1e2f7a 55%,#16225e 100%)',
        'grad-sidebar': 'linear-gradient(180deg,#1c2c66 0%,#162149 100%)',
        'grad-workspace': 'linear-gradient(135deg,#a01f3c,#6d1226)',
        'grad-gold': 'linear-gradient(135deg,#FCD34D,#F59E0B)',
        'grad-aurora':
          'radial-gradient(900px 500px at 80% -10%,rgba(91,134,255,.35) 0%,transparent 55%),linear-gradient(135deg,#16225e 0%,#1e2f7a 45%,#2f49c0 100%)',
        'dot-grid': 'radial-gradient(rgba(255,255,255,.10) 1px, transparent 1px)',
      },
      backgroundSize: { 'dot-grid': '22px 22px' },
      maxWidth: { container: '1200px', admin: '1320px' },
      keyframes: {
        'fade-up': { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'pulse-glow': { '0%,100%': { boxShadow: '0 0 0 0 rgba(6,182,212,.5)' }, '50%': { boxShadow: '0 0 0 10px rgba(6,182,212,0)' } },
      },
      animation: {
        'fade-up': 'fade-up .5s cubic-bezier(.16,1,.3,1) both',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 1.4s linear infinite',
        'pulse-glow': 'pulse-glow 2.4s ease-out infinite',
      },
      transitionTimingFunction: { out: 'cubic-bezier(.16,1,.3,1)', inout: 'cubic-bezier(.65,0,.35,1)' },
    },
  },
  plugins: [],
};

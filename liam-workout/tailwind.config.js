/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Obsidian backgrounds with a warm undertone — like the Pantheon at dusk
        bg: {
          DEFAULT: '#0a0806',      // deep warm black
          elevated: '#14100c',     // oiled bronze shadow
          card: '#1a1510',         // warm charcoal marble
          hover: '#241c16',
        },
        border: {
          DEFAULT: '#2a221c',      // patina bronze
          hover: '#3a2f26',
          gold: '#5a4a34',
        },
        text: {
          DEFAULT: '#f2e8d3',      // warm ivory, aged parchment
          muted: '#a89683',        // parchment
          faint: '#6b5d50',
        },
        // Champagne gold — the primary accent
        accent: {
          DEFAULT: '#d4a574',
          hover: '#e3b88a',
          muted: '#d4a57422',
          glow: '#d4a57440',
          dim: '#8b6b47',
          deep: '#6b4e2e',
        },
        success: '#7a9473',        // sage olive
        warning: '#d4a574',        // gold
        danger: '#a23e3a',         // wine
        // Refined day colors — earthen, classical
        push: '#c97b3e',           // bronze / fire
        pull: '#6b8db5',           // steel blue
        legs: '#8b5a9e',           // imperial amethyst
        cardio: '#b85450',         // crimson
        recovery: '#7a9473',       // olive / sage
      },
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        imperial: '0.24em',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      boxShadow: {
        'glow': '0 0 24px -4px rgba(212, 165, 116, 0.35)',
        'glow-lg': '0 0 40px -8px rgba(212, 165, 116, 0.45)',
        'card': '0 1px 2px 0 rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(212, 165, 116, 0.04)',
        'card-hover': '0 10px 28px -6px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(212, 165, 116, 0.08)',
        'inset-gold': 'inset 0 1px 0 rgba(212, 165, 116, 0.12)',
      },
    },
  },
  plugins: [],
}

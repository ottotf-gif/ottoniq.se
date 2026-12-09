/** @type {import('tailwindcss').Config} */
// Färger och typsnitt: se DESIGN.md (samma innehåll som designskillen ottoniq-design).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        // V2-palett
        canvas: '#FFFFFF',
        mist: '#F5F5F7',
        fg: '#1D1D1F',
        'fg-2': '#6E6E73',
        'fg-3': '#86868B',
        hair: '#D2D2D7',
        sea: '#1B3A4E',
        'sea-2': '#142C3C',

        // Äldre namn, mappade till ljus palett så att scan-, projekt- och
        // policysidorna följer med utan att skrivas om.
        ink: '#FFFFFF',
        'ink-2': '#F5F5F7',
        line: '#D2D2D7',
        paper: '#1D1D1F',
        mute: '#6E6E73',
        dim: '#86868B',
        lime: '#1B3A4E',
        bg: '#FFFFFF',
        'bg-elev': '#F5F5F7',
        'bg-card': '#F5F5F7',
        surface: '#F5F5F7',
        'border-subtle': '#E5E5EA',
        border: '#D2D2D7',
        text: '#1D1D1F',
        'text-muted': '#6E6E73',
        'text-dim': '#86868B',
        accent: '#1B3A4E',
        'accent-dim': '#142C3C',
      },
      transitionTimingFunction: {
        film: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

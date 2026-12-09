/** @type {import('tailwindcss').Config} */
// Färger och typsnitt definieras i DESIGN.md — ändra där först.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Instrument Sans', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      colors: {
        // Cinematisk palett (DESIGN.md §4)
        ink: '#07080A',
        'ink-2': '#0E0F12',
        line: '#1E2026',
        paper: '#F2EFE8',
        mute: '#9A988F',
        dim: '#5E5D57',
        lime: '#C6F432',

        // Äldre tokens — används fortfarande av scan-sidorna och integritetspolicyn
        bg: '#07080A',
        'bg-elev': '#0E0F12',
        'bg-card': '#121317',
        surface: '#1C1D27',
        'border-subtle': '#1E2026',
        border: '#26282F',
        text: '#F2EFE8',
        'text-muted': '#9A988F',
        'text-dim': '#5E5D57',
        accent: '#C6F432',
        'accent-dim': '#A8D028',
      },
      transitionTimingFunction: {
        film: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

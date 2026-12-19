/** @type {import('tailwindcss').Config} */
// Every color is a CSS variable from src/index.css, so the light
// and dark themes are one swap of --bg and --fg. The old token names stay
// (cream for the paper and its hairlines, clay for the former accent, slate
// for text grays) so the components did not need rewriting; what they point at
// changed:
//   white         -> the surface of cards, inputs and buttons
//   cream         -> the page
//   clay          -> the one accent, the original Mimir indigo: where you are, what
//                    you can act on (active nav, the role switch, links,
//                    focused inputs, Example and Tip)
//   ink           -> the ink
//   slate         -> ink tints for secondary text
//   rose, emerald, amber -> the three signal colors (wrong, done, draft)
const shadowPop = '0 10px 30px color-mix(in srgb, var(--fg) 14%, transparent)'
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        white: 'var(--surface)',
        cream: {
          DEFAULT: 'var(--bg)',
          100: 'var(--t04)',
          150: 'var(--t08)',
          200: 'var(--t20)',
          300: 'var(--t35)',
        },
        clay: {
          50: 'var(--accent08)',
          100: 'var(--accent14)',
          200: 'var(--accent30)',
          300: 'var(--accent50)',
          400: 'var(--accent)',
          500: 'var(--accent)',
          600: 'var(--accent)',
          700: 'var(--accent-strong)',
        },
        ink: 'var(--fg)',
        slate: {
          400: 'var(--t45)',
          500: 'var(--muted)',
          600: 'var(--t72)',
          700: 'var(--t84)',
          800: 'var(--fg)',
          900: 'var(--fg)',
        },
        rose: {
          50: 'var(--redbg)',
          300: 'var(--red50)',
          400: 'var(--red)',
          500: 'var(--red)',
          600: 'var(--red)',
          700: 'var(--red)',
        },
        emerald: {
          50: 'var(--greenbg)',
          100: 'var(--greenbg)',
          200: 'var(--green35)',
          600: 'var(--green)',
          700: 'var(--green)',
        },
        amber: {
          50: 'var(--amberbg)',
          400: 'var(--amber)',
          600: 'var(--amber)',
          700: 'var(--amber)',
          950: 'var(--fg)',
        },
      },
      boxShadow: {
        sm: 'none',
        DEFAULT: 'none',
        md: 'none',
        lg: shadowPop,
        xl: shadowPop,
        '2xl': shadowPop,
      },
    },
  },
  plugins: [],
}

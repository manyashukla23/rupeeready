/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest:  '#2D4A2D',
        moss:    '#4A6741',
        sage:    '#8FAF6E',
        sage2:   '#C8D9A8',
        cream:   '#F5F0E8',
        linen:   '#EDE5D4',
        linen2:  '#D9CEBC',
        gold:    '#C9A84C',
        gold2:   '#E8CA7A',
        stone:   '#8C7B5E',
        stone2:  '#6B5C44',
        night:   '#141F14',
        night2:  '#1E3020',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans:  ['var(--font-sans)',  'system-ui', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 32s linear infinite',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease forwards',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        'pulse-dot': { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.4, transform: 'scale(0.75)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F1B3D',
        'ink-soft': '#264B85',
        paper: '#FFFFFF',
        'paper-deep': '#F1F6FC',
        'paper-deeper': '#E5EFFA',
        accent: '#2C8AE5',
        'accent-deep': '#1F6FBF',
        'accent-light': '#5BA8EC',
        muted: '#6B7585',
        body: '#1F2937',
        rule: 'rgba(15,27,61,.12)',
        green: '#10B981',
        'green-soft': '#D1FAE5',
        amber: '#F59E0B',
        red: '#EF4444',
        disabled: '#A8B0BD',
        'foot-bg': '#07112B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease-in-out infinite',
        bolt: 'bolt 1.6s ease-in-out infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        ring: 'ring 1.6s ease-out infinite',
        shine: 'shine 2.4s ease-in-out infinite',
        'progress-shine': 'progressShine 1.6s ease-in-out infinite',
        'ticker-in': 'tickerIn .6s cubic-bezier(.2,.8,.2,1) .8s both',
        'ticker-fade': 'tickerFade .35s ease both',
        'ticker-out': 'tickerOut .35s ease forwards',
        'success-in': 'successIn .4s ease both',
        'pop-in': 'popIn .5s cubic-bezier(.2,1.5,.6,1) both',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        bolt: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '45%': { opacity: '.4', transform: 'scale(.92)' },
          '55%': { opacity: '1', transform: 'scale(1.05)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.45' },
        },
        ring: {
          '0%': { opacity: '.6', transform: 'scale(1)' },
          '100%': { opacity: '0', transform: 'scale(2.2)' },
        },
        shine: {
          '0%': { left: '-150%' },
          '60%, 100%': { left: '160%' },
        },
        progressShine: {
          '0%': { transform: 'translateX(-30px)' },
          '100%': { transform: 'translateX(30px)' },
        },
        tickerIn: {
          from: { opacity: '0', transform: 'translateX(-30px) scale(.95)' },
          to: { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        tickerFade: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        tickerOut: {
          to: { opacity: '0', transform: 'translateX(-30px) scale(.95)' },
        },
        successIn: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          from: { opacity: '0', transform: 'scale(.5)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};

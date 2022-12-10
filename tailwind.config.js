const defaultTheme = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');
const plugin = require('tailwindcss/plugin');

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  important: false,
  variants: {
    opacity: ({ after }) => after(['disabled']),
  },
  theme: {
    ripple: {
      colors: {
        current: 'currentColor',
        green: colors.emerald,
        yellow: colors.amber,
        purple: colors.violet,
        gray: colors.neutral,
        blule: colors.blue,
      },
    },
    screens: {
      xs: '540px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      custom2xl: '1365px',
    },
    fontFamily: {
      nunito: ['"Nunito", sans-serif'],
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '12px',
        sm: '1rem',
        lg: '45px',
        xl: '5rem',
        '2xl': '13rem',
      },
    },
    extend: {
      animation: {
        border: 'border 4s ease infinite',
      },
      keyframes: {
        border: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      fontFamily: {
        inter: ['"Inter", sans-serif'],
      },
      colors: {
        current: 'currentColor',
        green: colors.emerald,
        yellow: colors.amber,
        purple: colors.violet,
        gray: colors.neutral,
        primary: '#3B82F6',
        error: '#f55353',
        customBlack: {
          50: '#121212',
          100: '#1e1e1e',
          200: '#2f2f2f',
          300: '#3f3f3f',
          400: '#4f4f4f',
          500: '#272727',
          900: '#9f9f9f',
        },
        diamondColor: '#448aff',
        clubColor: '#66bb6a',
        heartColor: '#ef5350',
        checkColor: '#5ab966',
        bet1Color: '#f03c3c',
        bet2Color: '#ca3232',
        allInColor: '#a32929',
        orangeColor: '#ff8f00',
      },
      backgroundImage: {
        ellipses:
          "url('/images/landing-page/images/ellipse1.png'), url('/images/landing-page/images/ellipse2.png')",
        smallEllipses:
          "url('/images/landing-page/images/smallEllipse1.png'), url('/images/landing-page/images/smallEllipse2.png')",
      },
      boxShadow: {
        sm: '0 2px 4px 0 rgb(60 72 88 / 0.15)',
        DEFAULT: '0 0 3px rgb(60 72 88 / 0.15)',
        md: '0 5px 13px rgb(60 72 88 / 0.20)',
        lg: '0 10px 25px -3px rgb(60 72 88 / 0.15)',
        xl: '0 20px 25px -5px rgb(60 72 88 / 0.1), 0 8px 10px -6px rgb(60 72 88 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(60 72 88 / 0.25)',
        inner: 'inset 0 2px 4px 0 rgb(60 72 88 / 0.05)',
        testi: '2px 2px 2px -1px rgb(60 72 88 / 0.15)',
        menuShadow:
          '0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)',
      },

      spacing: {
        0.75: '0.1875rem',
        3.25: '0.8125rem',
      },

      maxWidth: ({ theme, breakpoints }) => ({
        1200: '71.25rem',
        992: '60rem',
        768: '45rem',
        screen: '100vw',
      }),

      zIndex: {
        1: '1',
        2: '2',
        3: '3',
        10: '10',
        999: '999',
        1200: '71.25rem',
        992: '60rem',
        768: '45rem',
      },
    },
  },
  plugins: [
    require('tailwindcss-ripple'),
    require('@tailwindcss/forms')({
      strategy: 'class',
    }),
    require('@tailwindcss/line-clamp'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    plugin(function ({ addVariant, e }) {
      addVariant('collapsed', ({ modifySelectors, separator }) => {
        modifySelectors(({ className }) => {
          return `.collapsed .${e(`collapsed${separator}${className}`)}`;
        });
      });
      addVariant('rtl', ({ modifySelectors, separator }) => {
        modifySelectors(({ className }) => {
          return `.rtl .${e(`rtl${separator}${className}`)}`;
        });
      });
    }),
  ],
};

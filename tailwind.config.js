/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#2F5D50',
          dark: '#24493E',
          light: '#EAF0ED',
          border: '#C5D6D0',
        },
        cream: {
          DEFAULT: '#FAF8F5',
          subtle: '#F3EFE8',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          border: '#E6E2DA',
        },
        charcoal: {
          DEFAULT: '#1F2937',
          muted: '#57606A',
        },
        terracotta: {
          DEFAULT: '#C86D51',
          light: '#FDF3EF',
          border: '#F2C9BC',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          dark: '#1EBE5B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Merriweather', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

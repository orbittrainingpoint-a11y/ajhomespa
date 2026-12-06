/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        abyss: '#0A1613',
        emerald: '#12271F',
        emeraldLight: '#1C3A2F',
        pine: '#1F4E3D',
        brass: '#C6A15B',
        brassLight: '#E4CE94',
        brassDark: '#9C7C3E',
        oxblood: '#6B2430',
        ivory: '#F7F3EC',
        linen: '#FBF8F2',
        sand: '#EDE4D3',
        ink: '#1A2420',
        stone: '#60695F',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

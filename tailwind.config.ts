import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FDF5EF',
        surface: '#FEFBF7',
        'tips-bg': '#E3D3BB',
        border: '#DDD6CE',
        text: {
          DEFAULT: '#797571',
          dark: '#514C46',
          secondary: '#A19B93',
        },
        accent: {
          DEFAULT: '#C9795F',
          hover: '#B96C55',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        ui: ['var(--font-ui)', 'sans-serif'],
      },
      borderRadius: {
        sm: '10px',
        md: '12px',
        lg: '14px',
        xl: '16px',
      },
      boxShadow: {
        soft: '0 6px 20px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
export default config


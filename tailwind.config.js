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
        'pes-dark': '#1e5631',
        'pes-dark-hover': '#164a27',
        'pes-lime': '#7cb342',
        'pes-gray': '#6b7280',
      },
    },
  },
  plugins: [],
}
export default config
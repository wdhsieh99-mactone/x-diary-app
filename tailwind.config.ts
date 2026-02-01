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
        'x-blue': '#1DA1F2',
        'x-black': '#000000',
        'x-dark': '#15202B',
        'x-darker': '#000000',
        'x-gray': '#536471',
        'x-light-gray': '#EFF3F4',
      },
    },
  },
  plugins: [],
}
export default config

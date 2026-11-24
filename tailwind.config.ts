import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        'serif-heading': ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0a1628',
          navy: '#0f2038',
          slate: '#1e293b',
          blue: '#1a56db',
          accent: '#2563eb',
          cyan: '#0284c7',
          light: '#f8fafc',
          muted: '#64748b',
          border: '#e2e8f0',
        },
      },
    },
  },
  plugins: [],
}
export default config

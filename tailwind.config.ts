import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { navy: { 50: '#F4F6FA', 100: '#E8ECF3', 300: '#8C9BB8', 700: '#1F3358', 900: '#111E36' }, ink: '#0A0A0A', line: '#D8DCE3' },
    fontFamily: { serif: ['Fraunces'], sans: ['Inter'], mono: ['JetBrains Mono'] },
    maxWidth: { '8xl': '90rem' }
  } },
  plugins: [typography]
} satisfies Config;

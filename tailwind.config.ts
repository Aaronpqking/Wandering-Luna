import type { Config } from 'tailwindcss';

const config: Config = { darkMode: ['class'], content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ivory: '#F8F6EF', 'soft-white': '#FBFAF7', green: '#496B50', forest: '#234638', sage: '#B7C8AD', night: '#102F24', clay: '#896B54', gold: '#D3E6C7', charcoal: '#252823' }, fontFamily: { display: ['var(--font-display)', 'Georgia', 'serif'], sans: ['var(--font-sans)', 'sans-serif'] }, borderRadius: { lg: '1rem', md: '0.75rem', sm: '0.5rem' } } }, plugins: [] };
export default config;

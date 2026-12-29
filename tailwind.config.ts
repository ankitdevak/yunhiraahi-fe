import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#101713', pine: '#1d3027', sand: '#f3efe6', saffron: '#e9a447' }, fontFamily: { display: ['Georgia','serif'] } } }, plugins: [] };
export default config;

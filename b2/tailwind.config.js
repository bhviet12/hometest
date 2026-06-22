/** @type {import('tailwindcss').Config} */
export default {
 content: ['./index.html', './src/**/*.{js,jsx}'],
 theme: {
 extend: {
 colors: {
 ink: {
 950: '#07081a',
 900: '#0a0b1e',
 850: '#0f1029',
 800: '#161835',
 700: '#1d2046',
 },
 neon: {
 indigo: '#6366f1',
 violet: '#8b5cf6',
 cyan: '#22d3ee',
 pink: '#f472b6',
 emerald: '#10b981',
 rose: '#fb7185',
 },
 },
 fontFamily: {
 sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
 mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
 },
 boxShadow: {
 glow: '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px -20px rgba(99,102,241,0.5)',
 card: '0 30px 80px -30px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.08)',
 'glow-strong':
 '0 0 0 1px rgba(255,255,255,0.12), 0 20px 60px -10px rgba(139,92,246,0.55)',
 },
 keyframes: {
 blob: {
 '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
 '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
 '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
 },
 shimmer: {
 '0%': { backgroundPosition: '-200% 0' },
 '100%': { backgroundPosition: '200% 0' },
 },
 'fade-up': {
 '0%': { opacity: '0', transform: 'translateY(4px)' },
 '100%': { opacity: '1', transform: 'translateY(0)' },
 },
 },
 animation: {
 blob: 'blob 18s ease-in-out infinite',
 'blob-slow': 'blob 24s ease-in-out infinite',
 shimmer: 'shimmer 2.4s linear infinite',
 'fade-up': 'fade-up 0.25s ease-out',
 },
 },
 },
 plugins: [],
};

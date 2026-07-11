/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: '#0d1117', light: '#ffffff' },
        surface: { DEFAULT: '#161b22', light: '#f6f8fa' },
        border: { DEFAULT: '#30363d', light: '#d0d7de' },
        ink: { DEFAULT: '#c9d1d9', light: '#1f2328' },
        muted: { DEFAULT: '#8b949e', light: '#57606a' },
        accent: { DEFAULT: '#3fb950', light: '#1a7f37' },
        learn: { DEFAULT: '#a371f7', light: '#8250df' }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      keyframes: {
        blink: { '0%,49%': { opacity: 1 }, '50%,100%': { opacity: 0 } },
        rise: { '0%': { opacity: 0, transform: 'translateY(16px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } }
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        rise: 'rise 0.6s ease-out both',
        float: 'float 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}

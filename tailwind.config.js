/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#334155',
          muted: '#64748B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F8FAFC',
          tint: '#F1F5F9',
        },
        accent: {
          DEFAULT: '#2563EB',
          dark: '#1D4ED8',
          indigo: '#4338CA',
          soft: '#EFF6FF',
          border: '#BFDBFE',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 16px rgba(15, 23, 42, 0.03)',
        'card-hover': '0 4px 12px rgba(15, 23, 42, 0.06), 0 12px 32px rgba(37, 99, 235, 0.07)',
      },
      maxWidth: {
        container: '1140px',
      },
    },
  },
  plugins: [],
};

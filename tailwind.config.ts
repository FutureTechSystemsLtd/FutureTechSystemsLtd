import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#a5228e', // Future Tech Systems Limited purple/magenta
          50: '#faf5fa',
          100: '#f5ebf5',
          200: '#ead4ea',
          300: '#d8b5d8',
          400: '#c089c0',
          500: '#a5228e',
          600: '#8f1b79',
          700: '#751665',
          800: '#5d1150',
          900: '#4a0e41',
          hover: '#c029a2',
        },
        secondary: {
          DEFAULT: '#0099cc', // Future Tech Systems Limited cyan/teal
          50: '#e6f7fb',
          100: '#cceef7',
          200: '#99ddef',
          300: '#66cce7',
          400: '#33bbdf',
          500: '#0099cc',
          600: '#0088b8',
          700: '#0077a5',
          800: '#006692',
          900: '#005580',
        },
        accent: {
          DEFAULT: '#e83e8c', // Pink accent
          50: '#fef0f8',
          100: '#fce1f1',
          200: '#f9c3e3',
          300: '#f5a5d5',
          400: '#f187c7',
          500: '#e83e8c',
          600: '#d93582',
          700: '#c92d78',
          800: '#b8266e',
          900: '#9c1f5e',
        },
        dark: {
          DEFAULT: '#2e2e2e', // Footer dark
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#2e2e2e',
          900: '#111827',
        },
        gray: {
          DEFAULT: '#4e4e4e', // Body text color
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#f2f2f2', // Header background
          300: '#e5e5e5',
          400: '#ccc',
          500: '#4e4e4e', // Body text
          600: '#787878',
          700: '#666',
          800: '#555',
          900: '#333',
        },
      },
    },
  },
  plugins: [],
};
export default config;

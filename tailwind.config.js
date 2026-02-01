/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agent: {
          dev: '#3B82F6',
          qa: '#10B981',
          security: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
}

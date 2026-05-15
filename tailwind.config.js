/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#0D2818',
        card: '#1B4332',
        gold: '#D4AF37',
        textPrimary: '#FFFFFF',
        textSecondary: '#A8B5A2',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./pages/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B5FFF",       // Figma primary (update hex if different)
        accent: "#FF6B6B",
        surface: "#F9FAFB",
        muted: "#6B7280",
        text: "#111827",
      },
      spacing: {
        // custom spacing tokens if you need exact px values
        '9': '2.25rem',      // example, Tailwind already has many
        '1200': '1200px',
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        // add any exact font sizes from Figma here
        'hero-1': ['56px', { lineHeight: '1.05' }], // example for big hero
        'lg-18': ['18px', { lineHeight: '1.6' }],
      },
      maxWidth: {
        'layout': '1200px',   // common Figma container value; adapt to 1440 canvas
      }
    },
  },
  plugins: [],
};

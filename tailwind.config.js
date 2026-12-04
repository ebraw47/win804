/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Matched from official Win804 Game app UI
        primary: '#0B3D24', // deep forest green canvas
        secondary: '#0F4A2C', // elevated panel green
        accent: '#FFD54A', // bright app gold / deposit yellow
        card: '#124F30', // game-tile surface green
        cta: '#FF2D2D', // app download / promo red
        'cta-icon': '#E31C23', // deeper red for CTA icons
      },
    },
  },
  plugins: [],
}

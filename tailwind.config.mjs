const family = ['"IBM Plex Mono"', "monospace"]

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    fontFamily: {
      sans: family,
      mono: family,
    },
    extend: {},
  },
  plugins: [],
}

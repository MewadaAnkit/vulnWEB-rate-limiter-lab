/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bgStart: '#0d1117',
                bgEnd: '#161b22',
                cardBg: '#1e242c',
                accent: '#58a6ff',
                accentHover: '#1f6feb',
            }
        },
    },
    plugins: [],
}

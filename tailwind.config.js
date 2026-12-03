/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            // Colours taken from the printed menu: dark green-black, cream
            // paper, gold rules and brick-red headings.
            colors: {
                ink: "#111a19",
                pine: "#1b2a29",
                line: "#2f4442",
                cream: "#f8f3e7",
                paper: "#fffdf7",
                gold: { light: "#e6c98a", DEFAULT: "#c9a24d", dark: "#8f6f24" },
                brick: "#7b3a2b",
            },
            fontFamily: {
                display: ['"Oswald Variable"', "Oswald", "Impact", "sans-serif"],
                sans: ['"Inter Variable"', "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
            },
        },
    },
    plugins: [],
};

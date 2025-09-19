/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/app/**/*.{ts,tsx,js,jsx}",
        "./src/components/**/*.{ts,tsx,js,jsx}",
        "./src/pages/**/*.{ts,tsx,js,jsx}"  // just in case you use pages directory
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}

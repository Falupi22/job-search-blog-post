import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: ['class', '[data-mode="dark"]'],
    corePlugins: { preflight: false },
    theme: {
        extend: {},
    },
    plugins: [
        typography
        // ...
    ],
}

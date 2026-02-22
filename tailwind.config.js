/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dds: {
                    blue: '#007BFF', // Approximation of the bright blue on the shield
                    dark: '#111827',
                    gray: '#374151',
                    accent: '#38bdf8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}

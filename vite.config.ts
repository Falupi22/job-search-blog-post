/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    optimizeDeps: {
        exclude: ['lucide-react'],
    },
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
                    mui: ['@mui/material', '@emotion/react', '@emotion/styled'],
                    charts: ['recharts'],
                    firebase: ['firebase/app', 'firebase/database'],
                    markdown: ['react-markdown', 'remark-gfm', 'rehype-raw', 'rehype-sanitize'],
                },
            },
        },
    },
    test: {
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
        css: false,
        testTimeout: 30000,
        environmentOptions: { jsdom: { url: 'https://blog.test/' } }, // a non-local host, so analytics code paths run
    },
})

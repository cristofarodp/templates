import {defineConfig} from 'vite'

export default defineConfig({
    plugins: [],
    base: "./",
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:8080",
                changeOrigin: true,
            },
        },
    },
    worker: {
        format: "es",
    },
})

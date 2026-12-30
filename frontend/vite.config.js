import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Les appels à /api sont transmis au backend Express
const proxy = { '/api': process.env.GOFOOD_API || 'http://127.0.0.1:4000' };

export default defineConfig({
    plugins: [react()],
    server: { port: 5180, proxy },
    preview: { port: 5180, proxy },
});

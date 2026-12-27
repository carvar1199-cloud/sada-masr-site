import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is published on GitHub Pages under /sada-masr-site/.
// `npm run build` (local preview) uses '/', `npm run build:pages` uses the repo base.
export default defineConfig(({ mode }) => ({
    base: mode === 'pages' ? '/sada-masr-site/' : '/',
    plugins: [react()],
}));

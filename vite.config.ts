import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work on GitHub Pages under ANY repository name.
// To pin it to a repo instead, use e.g. base: '/your-repo-name/'.
export default defineConfig({ plugins: [react()], base: './' });

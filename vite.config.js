import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { getSiteOrigin, seoPlugin } from './scripts/seo.mjs';

export default defineConfig(({ mode }) => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), '') };
  return {
    base: '/',
    plugins: [react(), tailwindcss(), seoPlugin(getSiteOrigin(env))],
    build: { target: 'es2022', sourcemap: false },
  };
});

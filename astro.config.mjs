import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Vercel provides the live domain at build time. Link previews need full image addresses.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  output: 'static',
  site: domain && `https://${domain}`,
  vite: { plugins: [tailwindcss()] },
});

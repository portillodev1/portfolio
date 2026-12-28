// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

// Páginas pré-renderizadas + API on-demand (ADR-0001). A Vercel define VERCEL=1 no build e
// precisa do adaptador dela; local e CI seguem no servidor Node (ADR-0005).
export default defineConfig({
  adapter: process.env.VERCEL ? vercel() : node({ mode: 'standalone' }),
});

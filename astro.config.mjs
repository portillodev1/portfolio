// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// ADR-0001: páginas pré-renderizadas + API on-demand no mesmo processo Node.
export default defineConfig({
  adapter: node({ mode: 'standalone' }),
});

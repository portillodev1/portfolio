import type { APIRoute } from 'astro';

// Rota on-demand: roda no servidor Node a cada request (ADR-0001).
export const prerender = false;

export const GET: APIRoute = () => Response.json({ status: 'ok' });

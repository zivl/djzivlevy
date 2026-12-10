import type { APIRoute } from 'astro';
import { releases } from '../data/releases';
import { releaseMarkdown } from '../lib/markdown';

const release = releases.find((r) => r.slug === 'lost-in-formation')!;

export const GET: APIRoute = () => new Response(releaseMarkdown(release), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

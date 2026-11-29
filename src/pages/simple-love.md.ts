import type { APIRoute } from 'astro';
import { releases } from '../data/releases';
import { releaseMarkdown } from '../lib/markdown';

const release = releases.find((r) => r.slug === 'simple-love')!;

export const GET: APIRoute = () => new Response(releaseMarkdown(release), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

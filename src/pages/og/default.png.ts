import type { APIRoute } from 'astro';
import { SITE } from '../../site.config';
import { renderOgPng } from '../../lib/og';

export const GET: APIRoute = async () => {
  const png = await renderOgPng({
    title: SITE.name,
    description: SITE.description,
    eyebrow: 'SOFTWARE ENGINEERING',
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};

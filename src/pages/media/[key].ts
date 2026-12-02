import { photoKeySchema } from '@/lib/content-schemas';
import { liveSiteUrl } from '@/lib/live-site';
import { readPhoto } from '@/lib/photo-store';

import type { APIRoute } from 'astro';

export const prerender = false;

/**
 * Team photos from Blobs, or from the live site locally so they match the content the loader fetched there.
 * Keys are random UUIDs never reused, so responses are cached forever.
 */
export const GET: APIRoute = async ({ params }) => {
  const key = params.key;
  if (!photoKeySchema.safeParse(key).success || key === undefined) {
    return new Response(null, { status: 404 });
  }
  const siteUrl = liveSiteUrl();
  if (siteUrl !== undefined) {
    const live = await fetch(new URL(`/media/${key}`, siteUrl));
    if (!live.ok) {
      return new Response(null, { status: live.status });
    }
    // Not passed through as is: fetch already decoded the body, so the live `Content-Encoding` header would be wrong.
    return new Response(await live.arrayBuffer(), {
      headers: { 'Content-Type': live.headers.get('Content-Type') ?? 'application/octet-stream' },
    });
  }
  const photo = await readPhoto(key);
  if (photo === null) {
    return new Response(null, { status: 404 });
  }
  return new Response(photo.data, {
    headers: {
      'Content-Type': photo.contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};

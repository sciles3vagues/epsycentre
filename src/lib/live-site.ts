/**
 * Live site that local dev reads published content and photos from, or `undefined` on Netlify (which reads its own
 * Blobs, as the public URL may be access-protected) or when `PUBLISHED_SITE_URL` isn't set.
 * `.env` values only reach `import.meta.env` (Astro doesn't copy them to `process.env`); CI/shell values are in `process.env`.
 */
export function liveSiteUrl(): string | undefined {
  if (process.env.NETLIFY === 'true') {
    return undefined;
  }
  const fromDotenv: unknown = import.meta.env.PUBLISHED_SITE_URL;
  const url = typeof fromDotenv === 'string' && fromDotenv !== '' ? fromDotenv : process.env.PUBLISHED_SITE_URL;
  return url === '' ? undefined : url;
}

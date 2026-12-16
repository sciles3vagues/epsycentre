// @ts-check
import { execFileSync } from 'node:child_process';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, envField, fontProviders } from 'astro/config';

// Required for sitemap, canonical and Open Graph URLs (see .env.example).
// On Netlify, `URL` (the site's main address) is the fallback so a missing SITE_URL never ships localhost URLs.
const SITE_URL = process.env.SITE_URL ?? process.env.URL ?? 'http://localhost:4321';

const BUILD_DATE = new Date().toISOString();

/**
 * Sitemap `lastmod`. The home page is rebuilt on each back-office publish, so the build date is its real change date.
 * Static pages use their source file's last commit, falling back to the build date without git history.
 * @param {string} pathname
 */
function lastModified(pathname) {
  if (pathname === '/') return BUILD_DATE;
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', `src/pages${pathname}.astro`], {
      encoding: 'utf8',
    }).trim();
    return date === '' ? BUILD_DATE : new Date(date).toISOString();
  } catch {
    return BUILD_DATE;
  }
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  // Printed QR codes point here. Keep it forever; 302 so the destination can change.
  redirects: { '/qr': { status: 302, destination: '/' } },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Off for Playwright (E2E=1): its shadow-DOM panels add h1s and nodes that locators and axe would see.
  devToolbar: { enabled: process.env.E2E === undefined },
  // Edge Functions aren't used; their local emulation needs a matching Deno install.
  adapter: netlify({ devFeatures: { edgeFunctions: false, images: true, environmentVariables: false } }),
  integrations: [
    react(),
    // The back office must never be advertised.
    sitemap({
      filter: page => !new URL(page).pathname.startsWith('/backoffice'),
      serialize: item => ({ ...item, lastmod: lastModified(new URL(item.url).pathname) }),
    }),
  ],
  env: {
    schema: {
      // Shared back-office password (Netlify env var, `.env` locally). Optional so builds work without it;
      // login is refused when unset.
      ADMIN_PASSWORD: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Netlify build hook URL, called by « Publier ». Unset locally: publishing then skips the rebuild.
      NETLIFY_BUILD_HOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Netlify deploy context (production, deploy-preview, branch-deploy…). Anything but production is noindex.
      CONTEXT: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  // Back-office session (Netlify Blobs driver, set by the adapter).
  session: {
    // `secure` left to Astro: on in production, off on http://localhost (Safari drops Secure cookies there).
    cookie: { name: 'epsy_admin', sameSite: 'strict' },
    ttl: 8 * 60 * 60,
  },
  // Hashes every inline script and style Astro emits. `frame-ancestors` can't go in a <meta> CSP: see netlify.toml.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      // `--reveal-delay` and similar custom properties are set with `style` attributes.
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      // Variable font so font-weight can animate (nav hover).
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      formats: ['woff2'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      formats: ['woff2'],
      fallbacks: ['sans-serif'],
    },
  ],
  build: {
    // `page.html`, not `page/index.html`: Netlify then serves `/page` and 301s `/page/` to it, matching `trailingSlash`.
    format: 'file',
    inlineStylesheets: 'auto',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

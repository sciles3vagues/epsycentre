# Epsycentre

Source of [epsycentre.fr](https://www.epsycentre.fr), the website of Epsycentre, a cognitive, behavioural and emotional therapy (TCCE) centre in Biarritz, France.

The site is a static [Astro](https://astro.build) build, styled with [Tailwind CSS](https://tailwindcss.com) and deployed on [Netlify](https://www.netlify.com). It is built to meet **WCAG 2.2 AA** and **RGAA 4.1**, and to be easy to find for search engines and AI agents.

## Highlights

- **Static first**: pages are plain HTML with zero client-side JavaScript by default. Interactive islands (React) are added only when needed.
- **Accessible by design**: semantic landmarks, a skip link, visible focus, reduced-motion support, and an axe-core scan in the end-to-end tests.
- **Discoverable**: per-page metadata, Open Graph and Twitter tags, JSON-LD structured data, `sitemap.xml`, `robots.txt` and `llms.txt`.
- **Back office**: a password-protected, `noindex` editor at `/backoffice` for the team and group content. See [docs/backoffice.md](docs/backoffice.md).

## Tech stack

| Area      | Tools                                                               |
| --------- | ------------------------------------------------------------------- |
| Framework | Astro 7 (static output, Islands Architecture), React 19 for islands |
| Styling   | Tailwind CSS 4, design tokens in `src/styles/global.css`            |
| Language  | TypeScript 6 (strict)                                               |
| Hosting   | Netlify (`@astrojs/netlify`), Netlify Blobs for back-office content |
| Quality   | ESLint 10, Prettier 3, Playwright + axe-core, commitlint, Husky     |

## Requirements

- Node **26 LTS** (the version in [`.nvmrc`](.nvmrc); `nvm use` picks it up)
- [pnpm](https://pnpm.io) (the version is pinned by `packageManager` in `package.json`)

## Getting started

```bash
nvm use
pnpm install
cp .env.example .env   # then set SITE_URL
pnpm dev               # http://localhost:4321
```

`SITE_URL` sets the canonical origin used for the sitemap, canonical links and Open Graph URLs. It is required for production builds.

### Environment variables

| Variable                 | Required | Purpose                                                                     |
| ------------------------ | -------- | --------------------------------------------------------------------------- |
| `SITE_URL`               | Yes      | Public origin of the site (on Netlify, `URL` is used as a fallback).        |
| `ADMIN_PASSWORD`         | No       | Back-office password. Login is refused when unset.                          |
| `NETLIFY_BUILD_HOOK_URL` | No       | Netlify build hook called by the back office to republish. Skipped locally. |

Never commit `.env`. Set secrets in the Netlify dashboard.

## Scripts

| Command         | Action                                                     |
| --------------- | ---------------------------------------------------------- |
| `pnpm dev`      | Start the dev server                                       |
| `pnpm build`    | Type-check (`astro check`) and build to `dist/`            |
| `pnpm check`    | Type-check `.astro` and `.ts` files only                   |
| `pnpm lint`     | ESLint (TypeScript, Astro, React, jsx-a11y in strict mode) |
| `pnpm format`   | Prettier (imports and Tailwind classes sorted)             |
| `pnpm test:e2e` | Playwright: axe WCAG scan, keyboard, SEO and header checks |
| `pnpm validate` | Everything CI runs (lint, format check, build, e2e)        |

## Project structure

```
src/
├── pages/        # File-based routes (.astro); robots.txt and llms.txt are generated endpoints
├── layouts/      # Layout.astro (<html>, <head>, skip link, <main>), BackofficeLayout.astro
├── components/   # .astro (static) or .tsx (interactive islands only); ui/ and sections/
├── config/       # site.ts, navigation.ts, breakpoints.ts
├── content/      # Content collections loaded from Netlify Blobs (team, groups)
├── lib/          # Helpers and server-side back-office modules
├── scripts/      # Client-side behaviour as small TypeScript modules
├── styles/       # global.css: Tailwind import, @theme tokens, base accessibility styles
└── actions/      # Astro Actions for the back office
tests/            # Playwright specs (a11y, keyboard, SEO, header)
public/           # Files served as-is (favicons, Open Graph image, fonts)
docs/             # Back-office architecture and client guide
```

## Contributing

- Commits follow [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `chore:`…). commitlint enforces this.
- Staged files are linted and formatted on commit. Don't bypass the hooks with `--no-verify`.
- Before opening a pull request, run `pnpm lint && pnpm build`, and `pnpm test:e2e` when markup, styles or routes change.
- Content and UI copy are in French. Code, comments and docs are in English.
- Conventions for architecture, accessibility and SEO are in [AGENTS.md](AGENTS.md).

## Documentation

- [AGENTS.md](AGENTS.md): architecture, conventions, accessibility and SEO rules
- [docs/backoffice.md](docs/backoffice.md): back-office architecture, environment variables and Netlify setup
- [docs/guide-backoffice.md](docs/guide-backoffice.md): client guide for the back office (in French)

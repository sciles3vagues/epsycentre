import { CONTEXT } from 'astro:env/server';

/** Netlify deploy previews and branch deploys must stay out of search results; local builds have no CONTEXT. */
export const IS_INDEXABLE_DEPLOY = CONTEXT === undefined || CONTEXT === 'production';

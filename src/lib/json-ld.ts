/** Serialises structured data for an inline `<script type="application/ld+json">`; `<` is escaped so content can't close the tag. */
export const toJsonLd = (data: unknown): string => JSON.stringify(data).replaceAll('<', '\\u003c');

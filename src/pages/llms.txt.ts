import { getCollection } from 'astro:content';

import { NAV_LINKS } from '@/config/navigation';
import { SITE } from '@/config/site';

import type { APIRoute } from 'astro';

/** https://llmstxt.org — add one line per important page. */
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string): string => new URL(path, site).href;
  const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }): number =>
    a.data.order - b.data.order;
  const members = (await getCollection('team')).sort(byOrder);
  const groupes = (await getCollection('groupes')).sort(byOrder);
  const { street, postalCode, city } = SITE.address;
  const { cities, region } = SITE.serviceArea;

  const body = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `Adresse : ${street}, ${postalCode} ${city}, France. Patients de ${cities.join(', ')} et de toute la ${region}. Prise de rendez-vous directement auprès de chaque thérapeute (coordonnées sur le site).`,
    '',
    '## Pages',
    '',
    `- [Accueil](${url('/')})`,
    ...NAV_LINKS.map(({ label, href }) => `- [${label}](${url(href)})`),
    `- [Mentions légales](${url('/mentions-legales')})`,
    ...(members.length > 0
      ? ['', '## L’équipe', '', ...members.map(({ data }) => `- ${data.name} : ${data.jobTitle}`)]
      : []),
    ...(groupes.length > 0 ? ['', '## Les groupes', '', ...groupes.map(({ data }) => `- ${data.name}`)] : []),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

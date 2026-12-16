export const SITE = {
  name: 'Epsycentre',
  locale: 'fr_FR',
  lang: 'fr',
  homeTitle:
    'Centre de thérapie cognitive, comportementale et émotionnelle à Biarritz. Psychiatres, psychologues et Thérapeutes TCCE.',
  description:
    'Centre de thérapies cognitives, comportementales et émotionnelles (TCCE) à Biarritz : psychiatres, psychologues et thérapeutes, en individuel ou en groupe.',
  defaultOgImage: {
    src: '/og-default.png',
    width: 1200,
    height: 630,
    alt: 'Logo Epsycentre sur fond dégradé orange.',
  },
  bookingModalId: 'prise-rdv',
  address: {
    street: '5 Rue Guy Petit',
    postalCode: '64200',
    city: 'Biarritz',
    region: 'Nouvelle-Aquitaine',
    country: 'FR',
  },
  geo: { latitude: 43.4783333, longitude: -1.5559868 },
  mapsUrl:
    'https://www.google.com/maps/place/EPSYCENTRE/@43.4783333,-1.5559868,869m/data=!3m3!1e3!4b1!5s0xd516ad6a1de9a6b:0x824ae99908893ac5!4m6!3m5!1s0xd516ba156506bc7:0xe907e42caa381dd8!8m2!3d43.4783333!4d-1.5559868!16s%2Fg%2F11p2v_zlv1',
} as const;

export const SITE = {
  name: 'Epsycentre',
  locale: 'fr_FR',
  lang: 'fr',
  homeTitle: 'Centre TCC à Biarritz : psychiatres, psychologues',
  description:
    'Centre de thérapies cognitives et comportementales (TCC, TCCE) à Biarritz, sur la Côte basque : psychiatres, psychologues et thérapeutes, en individuel ou en groupe.',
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
  serviceArea: { region: 'Côte basque', cities: ['Biarritz', 'Bayonne', 'Anglet'] },
  geo: { latitude: 43.4783333, longitude: -1.5559868 },
  // Keep in sync with the Google Business Profile.
  openingHours: [
    { days: ['Monday'], opens: '09:00', closes: '19:30' },
    { days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' },
  ],
  mapsUrl:
    'https://www.google.com/maps/place/EPSYCENTRE/@43.4783333,-1.5559868,869m/data=!3m3!1e3!4b1!5s0xd516ad6a1de9a6b:0x824ae99908893ac5!4m6!3m5!1s0xd516ba156506bc7:0xe907e42caa381dd8!8m2!3d43.4783333!4d-1.5559868!16s%2Fg%2F11p2v_zlv1',
} as const;

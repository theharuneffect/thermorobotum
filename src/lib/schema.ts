import { SITE } from '../data/site';

const U = SITE.url;
export const ids = {
  website: `${U}/#website`,
  org: `${U}/#organization`,
  person: `${U}/#harun-bey`,
};

export const baseGraph = () => [
  {
    '@type': 'WebSite',
    '@id': ids.website,
    url: U,
    name: SITE.name,
    alternateName: ['Thermo Robotum İstanbul', 'thermorobotum'],
    inLanguage: 'tr-TR',
    publisher: { '@id': ids.org },
  },
  {
    '@type': 'Organization',
    '@id': ids.org,
    name: SITE.name,
    url: U,
    logo: { '@type': 'ImageObject', url: `${U}/icon-512.png`, width: 512, height: 512 },
    image: `${U}/og.jpg`,
    description:
      'Thermomix TM7 satın alma kararını ve resmî sipariş adımlarını açıklayan bağımsız danışman bilgilendirme sitesi.',
    founder: { '@id': ids.person },
    areaServed: { '@type': 'City', name: 'İstanbul' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${U}/harun-bey`,
      availableLanguage: ['tr'],
      areaServed: 'TR',
    },
  },
  {
    '@type': 'Person',
    '@id': ids.person,
    name: SITE.consultant,
    alternateName: ['Harun Bey', 'Thermomix Danışmanı Harun Bey', 'İstanbul Thermomix danışmanı Harun Bey'],
    jobTitle: 'Thermomix Yetkili Satış Danışmanı',
    hasOccupation: { '@type': 'Occupation', name: 'Thermomix Satış Danışmanı', occupationLocation: { '@type': 'City', name: 'İstanbul' } },
    description: `İstanbul’da Thermomix TM7 tanıtımı, kampanya ve resmî sipariş desteği veren Thermomix Yetkili Satış Danışmanı. Danışman kodu (Danışman ID): ${SITE.code}.`,
    url: `${U}/harun-bey`,
    identifier: { '@type': 'PropertyValue', name: 'Thermomix danışman kodu', value: SITE.code },
    worksFor: { '@id': ids.org },
    areaServed: [{ '@type': 'City', name: 'İstanbul' }, { '@type': 'Country', name: 'Türkiye' }],
    knowsAbout: ['Thermomix TM7', 'Cookidoo', 'Thermomix danışman kodu', 'Thermomix danışman ID', 'Thermomix kampanyası', 'Mutfak robotu'],
  },
];

export const breadcrumb = (path: string, items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${U}${path}#breadcrumb`,
  itemListElement: [{ name: 'Ana sayfa', path: '' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${U}${it.path}`,
  })),
});

export const faqPage = (path: string, faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': `${U}${path}#faq`,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const product = (path: string, opts: { description: string; price?: number; validThrough?: string }) => ({
  '@type': 'Product',
  '@id': `${U}${path}#product`,
  name: 'Thermomix TM7',
  model: 'TM7',
  sku: '63109',
  image: [`${U}/og.jpg`],
  description: opts.description,
  brand: { '@type': 'Brand', name: 'Thermomix' },
  manufacturer: { '@type': 'Organization', name: 'Vorwerk' },
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Ekran', value: '10 inç çoklu dokunmatik' },
    { '@type': 'PropertyValue', name: 'Karıştırma kabı kapasitesi', value: '2,2 litre' },
    { '@type': 'PropertyValue', name: 'Mod sayısı', value: '20’den fazla' },
  ],
  ...(opts.price
    ? {
        offers: {
          '@type': 'Offer',
          url: SITE.storeUrl,
          priceCurrency: 'TRY',
          price: String(opts.price),
          ...(opts.validThrough ? { priceValidUntil: opts.validThrough } : {}),
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@type': 'Organization', name: 'Vorwerk Türkiye' },
        },
      }
    : {}),
});

export const service = () => ({
  '@type': 'Service',
  '@id': `${U}/#service`,
  name: 'İstanbul Thermomix danışmanlığı',
  serviceType: 'Thermomix TM7 satın alma danışmanlığı',
  provider: { '@id': ids.person },
  areaServed: [{ '@type': 'City', name: 'İstanbul' }, { '@type': 'Country', name: 'Türkiye' }],
  availableChannel: { '@type': 'ServiceChannel', serviceUrl: U },
  description:
    'Thermomix TM7 için satın alma öncesi bilgilendirme, resmî Vorwerk mağazasında danışman koduyla sipariş desteği ve satın alım sonrası İstanbul Avrupa Bölgesi Tanıtım Evi organizasyonu.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', description: 'Danışmanlık ve danışman kodu kullanımı ücretsizdir.' },
});

// Sitenin tüm sabit bilgileri tek yerde. Kod, numara veya link değişirse yalnızca burayı güncelleyin.
export const SITE = {
  name: 'Thermo Robotum',
  url: 'https://thermorobotum.com',
  locale: 'tr_TR',
  lang: 'tr',
  code: 'TM095146',
  consultant: 'Yetkili Satış Danışmanı Harun Bey',
  consultantShort: 'Harun Bey',
  phone: '+905377314305',
  phoneDisplay: '0537 731 43 05',
  city: 'İstanbul',
  district: 'Avrupa Bölgesi',
  gaId: 'G-CSGZK5NTJQ',
  storeUrl:
    'https://thermomix.vorwerk.com.tr/vorwerk-katalog/t%C3%BCm-%C3%9Cr%C3%BCnler/thermomix-tm7/p/63109',
  productInfoUrl: 'https://thermomix.vorwerk.com.tr/tr/c/home/urunler/thermomix/tm7',
  cookidooUrl: 'https://cookidoo.com.tr/',
  whatsappText:
    'Merhaba, Thermomix TM7 hakkında bilgi almak ve danışman desteğinizden yararlanmak istiyorum.',
  description:
    'Thermomix TM7 özelliklerini ve güncel fırsatları keşfedin. İstanbul Thermomix danışman kodu TM095146 ile resmî Vorwerk mağazasında satın alma adımlarını inceleyin.',
} as const;

export const whatsappUrl = (text: string = SITE.whatsappText) =>
  `https://wa.me/${SITE.phone.replace('+', '')}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: '/thermomix-tm7', label: 'TM7' },
  { href: '/thermomix-tm7-fiyat', label: 'Fiyat' },
  { href: '/ozel-tarifler', label: 'Özel Tarifler' },
  { href: '/rehberler', label: 'Rehberler' },
  { href: '/sik-sorulanlar', label: 'SSS' },
];

export const FOOTER_GROUPS = [
  {
    title: 'Thermomix TM7',
    links: [
      { href: '/thermomix-nedir', label: 'Thermomix nedir?' },
      { href: '/thermomix-tm7', label: 'TM7 rehberi' },
      { href: '/thermomix-tm7-ozellikleri', label: 'Özellikler' },
      { href: '/thermomix-tm7-modlari', label: 'Modlar' },
      { href: '/thermomix-tm7-fiyat', label: 'Güncel fiyat' },
      { href: '/thermomix-taksit', label: 'Taksit seçenekleri' },
      { href: '/thermomix-kampanyalari', label: 'Kampanyalar' },
    ],
  },
  {
    title: 'Satın alma',
    links: [
      { href: '/thermomix-satin-al', label: 'Satın alma rehberi' },
      { href: '/thermomix-danisman-kodu', label: 'Danışman kodu' },
      { href: '/thermomix-danismani-bul', label: 'Danışman bul' },
      { href: '/thermomix-istanbul', label: 'Thermomix İstanbul' },
      { href: '/thermomix-demo', label: 'Avrupa Bölgesi Tanıtım Evi' },
    ],
  },
  {
    title: 'Rehberler',
    links: [
      { href: '/rehberler/thermomix-alinir-mi', label: 'Thermomix alınır mı?' },
      { href: '/rehberler/tm7-kimler-icin-uygun', label: 'TM7 kimler için uygun?' },
      { href: '/rehberler/thermomix-kac-kisilik', label: 'Kaç kişilik?' },
      { href: '/rehberler/tm6-tm7-farki', label: 'TM6 ve TM7 farkı' },
      { href: '/rehberler/cookidoo-ucretli-mi', label: 'Cookidoo ücretli mi?' },
    ],
  },
  {
    title: 'Thermo Robotum',
    links: [
      { href: '/harun-guven', label: 'Danışman hakkında' },
      { href: '/sik-sorulanlar', label: 'Sık sorulanlar' },
      { href: '/ozel-tarifler', label: 'Özel tarifler' },
      { href: '/cookidoo', label: 'Cookidoo nedir?' },
      { href: '/gizlilik', label: 'Gizlilik ve çerezler' },
    ],
  },
];

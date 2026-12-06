// Güncel kampanya. Yeni kampanya geldiğinde yalnızca bu dosyayı güncelleyin.
// `end` tarihi geçtiğinde site kampanya bloklarını otomatik gizler ve
// "güncel kampanyayı danışmana sorun" kartını gösterir (site her gün yeniden derlenir).
export const CAMPAIGN = {
  name: 'Kasım Fırsatı',
  headline: 'İçinizi Isıtan Fırsat!',
  start: '2026-11-01',
  end: '2026-11-30',
  periodLabel: '1–30 Kasım 2026',
  price: 89990,
  priceLabel: '89.990 TL',
  installments: 'Vade farksız 9 taksit',
  strip: 'Kuponla Thermomix® Karıştırma Kabı 6.000 TL',
  bullets: [
    'Tanıtımlardan birine katılıp Thermomix® TM7 satın alanlara Thermomix® Karıştırma Kabı, kupon kodu ile 6.000 TL',
    'Thermomix® Karıştırma Kabının görselde belirtilen normal fiyatı: 15.990 TL',
    'İlk defa Cookidoo® aboneliği satın alanlara 3 aylık üyelik ücretsiz',
  ],
  terms:
    '1–30 Kasım 2026 tarihleri arasında geçerlidir; 2.500 adet stokla sınırlıdır ve başka kampanyalarla birleştirilemez. Kampanyadan nasıl yararlanacağınızı bağımsız Thermomix® danışmanınızdan öğrenebilirsiniz. 3 aylık ücretsiz Cookidoo® üyeliği ilk defa abonelik satın alanlar için geçerlidir. Vorwerk Türkiye kampanyayı değiştirme hakkını saklı tutar. Danışman kodu TM095146, kampanyada kullanılan kupon kodundan ayrıdır.',
  imageWide: 'kasim-kampanyasi-desktop',
  imageSquare: 'kasim-kampanyasi-kare',
};

const todayIstanbul = () =>
  new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }))
    .toISOString()
    .slice(0, 10);

export const campaignActive = () => {
  if (process.env.FORCE_CAMPAIGN === '1') return true;
  const t = todayIstanbul();
  return t >= CAMPAIGN.start && t <= CAMPAIGN.end;
};

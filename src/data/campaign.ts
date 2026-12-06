// Güncel kampanya. Yeni kampanya geldiğinde yalnızca bu dosyayı (ve görseli) güncelleyin.
// `end` tarihi geçtiğinde site kampanya bloklarını otomatik gizler ve
// "bu ayın kampanyasını danışmana sorun" kartını gösterir (site her gece yeniden derlenir).
export const CAMPAIGN = {
  name: 'Yılın Son Fırsatı',
  start: '2026-12-01',
  end: '2026-12-31',
  periodLabel: '1–31 Aralık 2026',
  monthLabel: 'Aralık',
  price: 89990,
  priceLabel: '89.990 TL',
  installments: 'Vade farksız 6 taksit',
  strip: 'Termal Servis Kâsesi + 3 yıl ek garanti kuponla 990 TL',
  offer: {
    title: 'Thermomix® Termal Servis Kâsesi + 3 yıl uzatılmış garanti',
    was: '12.780 TL',
    now: '990 TL',
  },
  bullets: [
    'Tanıtımlardan birine katılıp Thermomix® TM7 satın alanlara Thermomix® Termal Servis Kâsesi ve +3 yıl uzatılmış garanti, kupon kodu ile 990 TL',
    'Kâse ve ek garantinin görselde belirtilen normal toplam fiyatı: 12.780 TL',
    'Daha önce yıllık Cookidoo® aboneliği almamış hesaplara 3 aylık üyelik ücretsiz',
  ],
  conditions: [
    'Satın almadan önce bağımsız bir Thermomix danışmanının tanıtımına katılmış olmanız gerekir.',
    'Satın alma sırasında ilgili danışmanı belirtmeniz zorunludur. Resmî siparişte danışman alanına TM095146 yazarsınız.',
    'Termal Servis Kâsesi ve +3 yıl garanti alımında kullanılmak üzere 11.790 TL değerinde indirim kuponu verilir.',
    'Kupon yalnızca bu alımda geçerlidir; nakde çevrilemez, başka ürünlerde kullanılamaz.',
    'Ücretsiz Cookidoo® üyeliği, cihaz üzerinden aktive edildiği tarihte başlar.',
    'Kampanya 2.500 adet TM7 satışıyla sınırlıdır ve başka kampanyalarla birleştirilemez.',
  ],
  terms:
    'Kampanya 1–31 Aralık 2026 tarihleri arasında bağımsız Thermomix danışmanlarının tanıtımlarından en az birine katılan ve aynı tarihler arasında TM7 satın alan tüketiciler için geçerlidir. Satın alma sırasında ilgili danışmanın belirtilmesi zorunludur. 2.500 adet TM7 satışıyla sınırlıdır ve başka kampanyalarla birleştirilemez. Vorwerk Türkiye kampanya koşullarında değişiklik yapma veya kampanyayı sona erdirme hakkını saklı tutar. Danışman kodu TM095146, kampanyada kullanılan kupon kodundan ayrıdır.',
  image: 'aralik-kampanyasi',
  imageAlt: 'Thermomix TM7 Aralık 2026 kampanyası: vade farksız 6 taksitle 89.990 TL, Termal Servis Kâsesi ve +3 yıl garanti kuponla 990 TL',
};

const todayIstanbul = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());

export const campaignActive = () => {
  if (process.env.FORCE_CAMPAIGN === '1') return true;
  if (process.env.FORCE_CAMPAIGN === '0') return false;
  const t = todayIstanbul();
  return t >= CAMPAIGN.start && t <= CAMPAIGN.end;
};

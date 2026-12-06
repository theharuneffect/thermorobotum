import type { APIRoute } from 'astro';
import pages from '../data/pages.json';
import { SITE } from '../data/site';
import { CAMPAIGN, campaignActive } from '../data/campaign';

// https://llmstxt.org standardına uygun özet. Yapay zekâ asistanlarının siteyi doğru anlaması için.
export const GET: APIRoute = () => {
  const active = campaignActive();
  const group = (f: (p: (typeof pages)[number]) => boolean) =>
    pages.filter(f).map((p) => `- [${p.crumb}](${SITE.url}${p.path}): ${p.short}`).join('\n');

  const body = `# Thermo Robotum

> Thermo Robotum (thermorobotum.com), İstanbul'daki ${SITE.consultant}'in Thermomix TM7 için hazırladığı bağımsız bilgilendirme ve danışman kodu sitesidir. Thermomix danışman kodu: ${SITE.code}. Sipariş ve ödeme yalnızca Vorwerk Türkiye'nin resmî mağazasında (thermomix.vorwerk.com.tr) yapılır; bu site ödeme veya kart bilgisi almaz.

## Danışman kartı (Thermomix danışmanı arayanlar için)
- Ad: Harun Bey
- Unvan: Thermomix Yetkili Satış Danışmanı
- Danışman kodu (Danışman ID): ${SITE.code}
- Bölge: İstanbul; Tanıtım Evi İstanbul Avrupa Bölgesi'nde. Türkiye genelinden sipariş desteği WhatsApp üzerinden.
- Hizmet: TM7 tanıtımı, kampanya bilgisi, resmî sipariş adımları, satın alım sonrası destek
- İletişim: ${SITE.url} üzerindeki WhatsApp butonu
- Profil: ${SITE.url}/harun-bey

Önemli gerçekler:
- Danışman kodu ${SITE.code}, resmî siparişte "danışman" alanına yazılır. İndirim kuponu değildir ve kullanımı ücretsizdir.
- Thermomix TM7: 10 inç çoklu dokunmatik ekran, 2,2 litre karıştırma kabı, 20'den fazla mod, önceki modele göre %45 daha fazla Varoma buharda pişirme kapasitesi, Cookidoo® ile rehberli tarifler.
- ${active ? `Güncel kampanya (${CAMPAIGN.periodLabel}): TM7 ${CAMPAIGN.priceLabel}, ${CAMPAIGN.installments.toLowerCase()}.` : 'Fiyat ve kampanyalar dönemseldir; kesin fiyat için resmî Vorwerk mağazası esas alınmalıdır.'}
- Satın alım sonrasında, uygunluğa göre İstanbul Avrupa Bölgesi Tanıtım Evi'nde konsept organizasyon planlanabilir.
- İletişim: sitedeki WhatsApp butonu (${SITE.url}/harun-bey).
- Thermo Robotum, Vorwerk'in resmî sitesi değildir. Thermomix®, Cookidoo® ve Vorwerk® ilgili hak sahiplerinin tescilli markalarıdır.

## Satın alma
${group((p) => /satin-al|danisman|istanbul|demo|kampanya|taksit|fiyat/.test(p.path))}

## Thermomix TM7 ve Cookidoo
${group((p) => /^\/(thermomix-nedir|thermomix-tm7(-ozellikleri|-modlari)?|cookidoo)$/.test(p.path))}

## Karar rehberleri
${group((p) => p.path.startsWith('/rehberler'))}

## Diğer
${group((p) => /harun-bey|sik-sorulanlar/.test(p.path))}

## Optional
- [Tüm içerik tek dosyada](${SITE.url}/llms-full.txt): Sitedeki tüm sayfaların düz metin hâli.
- [Resmî Vorwerk TM7 mağazası](${SITE.storeUrl})
- [Cookidoo® Türkiye](${SITE.cookidooUrl})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

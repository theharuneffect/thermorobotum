# thermorobotum.com

Thermo Robotum: Thermomix TM7 bilgilendirme ve danışman kodu (TM095146) sitesi. Astro ile statik olarak derlenir.

## Nasıl çalışır?

- `main` dalına yapılan her değişiklikte GitHub Actions siteyi derler ve sonucu **`deploy`** dalına koyar.
- Hostinger, Git entegrasyonu ile **`deploy`** dalını `public_html` klasörüne çeker (hPanel > thermorobotum.com > Gelişmiş > Git). FTP ile yükleme kullanılmıyor.
- Site her gece yeniden derlenir; süresi biten kampanya otomatik olarak gizlenir.

## Sık yapılan güncellemeler

| Ne değişecek? | Dosya |
| --- | --- |
| Kampanya (fiyat, tarih, maddeler) | `src/data/campaign.ts` |
| Danışman kodu, telefon, mağaza linki, GA kimliği | `src/data/site.ts` |
| İç sayfa metinleri, SSS'ler | `src/data/pages.json` |
| Ana sayfa | `src/pages/index.astro` |

## Yerelde çalıştırma

```bash
npm install
npm run dev
```

## SEO / AEO / AIO

- Her sayfada canonical, Open Graph, Twitter kartı ve schema.org JSON-LD (WebSite, Organization, Person, WebPage, Article/Product, BreadcrumbList, FAQPage, HowTo).
- "Kısa yanıt" kutuları ve `speakable` işaretlemesi (yanıt motorları ve sesli asistanlar için).
- `/llms.txt` ve `/llms-full.txt` (yapay zekâ asistanları için site özeti ve tam içerik).
- `/robots.txt` yapay zekâ arama botlarına açık; `/sitemap-index.xml` otomatik üretilir.
- `.htaccess`: HTTPS, www'suz adres, temiz URL'ler, önbellek ve güvenlik başlıkları.

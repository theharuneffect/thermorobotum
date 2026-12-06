// Thermomix TM7 modları. Kaynak: Vorwerk resmî destek sayfaları, TM7 teknik bilgi föyü ve Vorwerk Türkiye basın dosyası.
// `temp` değeri LED çubuğunun rengini belirler (0-160).
export type Mode = {
  k: string;
  t: string;
  icon: string;
  temp: number;
  read: { l: string; v: string }[];
  d: string;
  use: string;
  isNew?: boolean;
};

export const MODES: Mode[] = [
  { k: 'manuel', t: 'Manuel', icon: 'dial', temp: 100, read: [{ l: 'Süre', v: 'siz seçin' }, { l: 'Sıcaklık', v: '120 °C’ye kadar' }, { l: 'Hız', v: '1–10, Turbo' }],
    d: 'Süreyi, sıcaklığı ve hızı siz belirlersiniz. Aile tariflerinizi veya kendi tariflerinizi TM7’ye uyarlamanın yolu bu mod.', use: 'Soğanı yağda öldürmek: 3 dk, 120 °C, hız 1' },
  { k: 'esmer', t: 'Esmerleştirme', icon: 'flame', temp: 160, isNew: true, read: [{ l: 'Sıcaklık', v: '160 °C’ye kadar' }, { l: 'Tür', v: 'Hafif veya yoğun' }, { l: 'Yağ', v: 'En fazla 100 ml' }],
    d: 'Et, tavuk ve sebzeleri yüksek sıcaklıkta kızartıp renk ve aroma kazandırır. TM7’de iki farklı esmerleştirme türü var ve manuel pişirmede de kullanılabiliyor.', use: 'Kuşbaşı etin dışını mühürlemek, soğanı karamelize etmek' },
  { k: 'sabit', t: 'Sabit pişirme', icon: 'pot', temp: 100, isNew: true, read: [{ l: 'Sıcaklık', v: '100 °C’ye kadar' }, { l: 'Bıçak', v: 'Dönmez' }, { l: 'Kapak', v: 'Açık' }],
    d: 'Kapak açıkken, bıçak dönmeden pişirir. Ocaktaki tencere gibi içine bakabilir, karıştırabilir, sosu yoğunlaştırabilirsiniz. Hassas malzemeler dağılmaz.', use: 'Domates sosunu koyulaştırmak, mantarı bütün pişirmek' },
  { k: 'buhar', t: 'Buharda pişirme', icon: 'steam', temp: 120, read: [{ l: 'Ekipman', v: 'Varoma®' }, { l: 'Kapasite', v: 'TM6’ya göre %45 daha fazla' }, { l: 'Katman', v: 'Kap + 2 Varoma katı' }],
    d: 'Kapta yemek pişerken üstteki Varoma katlarında sebze, balık veya köfte buharda pişer. Bir akşam yemeğinin tamamı tek seferde hazırlanabilir.', use: 'Altta bulgur, ortada levrek, üstte sebze' },
  { k: 'hamur', t: 'Hamur', icon: 'dough', temp: 0, read: [{ l: 'Hareket', v: 'Aralıklı yoğurma' }, { l: 'Süre', v: 'Tarife göre' }, { l: 'Kullanım', v: 'Ekmek, pizza, poğaça' }],
    d: 'Elle yoğurma ritmini taklit eden aralıklı hareketle hamuru birkaç dakikada pürüzsüz hale getirir.', use: 'Pizza hamuru: 2 dk hamur modu' },
  { k: 'sousvide', t: 'Vakumda pişirme', icon: 'drop', temp: 65, read: [{ l: 'Sıcaklık', v: '40–85 °C' }, { l: 'Süre', v: '12 saate kadar' }, { l: 'Sonuç', v: 'Eşit pişme, sulu doku' }],
    d: 'Vakumlu poşetteki yiyeceği sabit ve düşük sıcaklıkta uzun süre pişirir. Et, balık ve sebzede restoran dokusu sağlar.', use: 'Somon, tavuk göğsü, kök sebzeler' },
  { k: 'ferment', t: 'Fermantasyon', icon: 'jar', temp: 40, read: [{ l: 'Sıcaklık', v: 'Düşük ve sabit' }, { l: 'Süre', v: 'Saatlerce' }, { l: 'Kullanım', v: 'Yoğurt, mayalama' }],
    d: 'Yararlı bakterilerin ve mayanın çalışması için gereken sabit ortamı sağlar. Ev yapımı yoğurt ve hamur mayalama için idealdir.', use: 'Ev yoğurdu, ekmek hamurunu mayalamak' },
  { k: 'yavas', t: 'Yavaş pişirme', icon: 'clock', temp: 90, read: [{ l: 'Sıcaklık', v: 'Düşük' }, { l: 'Süre', v: 'Saatlerce' }, { l: 'Sonuç', v: 'Lokum gibi et' }],
    d: 'Düşük sıcaklıkta uzun süre pişirerek et yemeklerini ve güveçleri yumuşatır, aromaların birleşmesini sağlar.', use: 'Tas kebabı, etli kuru fasulye' },
  { k: 'pirinc', t: 'Pirinç pişirici', icon: 'bowl', temp: 100, read: [{ l: 'Sepet', v: '1,4 litre' }, { l: 'Kapasite', v: 'Yaklaşık 350 g pirinç' }, { l: 'Sonuç', v: 'Tane tane' }],
    d: 'Pirinç ve diğer tahılları pişirme sepetinde, tahmin gerektirmeden tane tane pişirir.', use: 'Pilav, bulgur, kinoa' },
  { k: 'koyu', t: 'Koyulaştırma', icon: 'whisk', temp: 90, read: [{ l: 'Hareket', v: 'Sürekli karıştırma' }, { l: 'Sonuç', v: 'Topaklanmaz' }, { l: 'Kullanım', v: 'Muhallebi, beşamel' }],
    d: 'Sütlü tatlılar ve soslar için ısıtırken sürekli karıştırır; topaklanma ve dibe tutma derdi olmaz.', use: 'Muhallebi, beşamel sos, puding' },
  { k: 'turbo', t: 'Turbo', icon: 'bolt', temp: 0, read: [{ l: 'Güç', v: 'En yüksek devir' }, { l: 'Süre', v: '0,5–2 sn darbeler' }, { l: 'Motor', v: '10.700 dev/dk’ya kadar' }],
    d: 'Kısa ve güçlü darbelerle doğrar; dokuyu darbe sayısıyla siz kontrol edersiniz.', use: 'Ceviz, sarımsak, parmesan' },
  { k: 'temiz', t: 'Ön temizlik', icon: 'sparkle', temp: 60, read: [{ l: 'Hazırlık', v: 'Su + birkaç damla deterjan' }, { l: 'Hareket', v: 'Isı ve karıştırma' }, { l: 'Sonuç', v: 'Kolay durulama' }],
    d: 'Kabı ısı ve hareketle önceden temizler; yapışan kalıntılar yumuşar ve durulama kolaylaşır.', use: 'Hamur ve sos sonrası' },
];

export const SPECS = [
  ['Ekran', '10 inç çoklu dokunmatik'],
  ['Motor', '500 W, bakım gerektirmeyen Vorwerk motoru'],
  ['Devir', '40–10.700 dev/dk; ters dönüş ve yumuşak karıştırma'],
  ['Isıtma', '1.000 W; en yüksek 160 °C'],
  ['Karıştırma kabı', '2,2 litre, yalıtımlı dış yüzey'],
  ['Pişirme sepeti', '1,4 litre (yaklaşık 350 g pirinç)'],
  ['Tartı', '1–3.000 g arası entegre tartı'],
  ['Bağlantı', 'Wi‑Fi ve Bluetooth®'],
  ['Tarifler', 'Cookidoo®’da 100.000’den fazla rehberli tarif'],
];

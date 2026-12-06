// Thermorobotum özel tarifleri. Cookidoo'da olmayan, TM7 ayarlarıyla yazılmış tarifler.
// Ayar alanları: time (süre), temp (sıcaklık), speed (hız), mode (TM7 modu), rev (ters dönüş).
export type Step = { t: string; s?: { time?: string; temp?: string; speed?: string; mode?: string; rev?: boolean } };
export type Ingredient = { q?: number; u?: string; n: string };
export type Recipe = {
  slug: string;
  cat: 'sporcu' | 'coklu' | 'hizli';
  title: string;
  desc: string;
  total: number; // dakika
  active: number; // dakika
  serves: number;
  servesLabel: string;
  level: 'Kolay' | 'Orta';
  modes: string[];
  protein?: string;
  colors: [string, string, string];
  ingredients: { group?: string; items: Ingredient[] }[];
  steps: Step[];
  tip: string;
  keywords: string[];
};

export const CATS = {
  sporcu: { t: 'Sporculara özel', d: 'Kas yapmak isteyenler için yüksek proteinli, düşük karbonhidratlı ve hazırlığı kolay tarifler.', bg: '#e3f5ea', ink: '#0b7a3b' },
  coklu: { t: 'Çoklu pişirme', d: 'Kap, sepet ve Varoma katlarını aynı anda kullanarak tek seferde bütün bir öğün.', bg: '#fde5dc', ink: '#a8321f' },
  hizli: { t: 'Hız katan', d: 'Yoğun günler için 5 ile 25 dakika arasında masada olan tarifler.', bg: '#fdf1d6', ink: '#8a5a00' },
} as const;

export const RECIPES: Recipe[] = [
  {
    slug: 'yulafli-muzlu-protein-pankek',
    cat: 'sporcu',
    title: 'Yulaflı muzlu protein pankek',
    desc: 'Un yerine TM7’de öğütülen yulaf, lor peyniri ve muzla hazırlanan yumuşak pankekler. Bir ölçek protein tozuyla porsiyon başına 30 gramın üzerine çıkar.',
    total: 20, active: 10, serves: 2, servesLabel: 'kişilik (8 adet)', level: 'Kolay',
    modes: ['Manuel', 'Turbo'], protein: 'Porsiyon başına yaklaşık 20 g protein; protein tozuyla yaklaşık 32 g',
    colors: ['#f4b740', '#c58b4a', '#fff3d6'],
    ingredients: [
      { items: [{ q: 80, u: 'g', n: 'yulaf ezmesi' }, { q: 1, n: 'olgun muz' }, { q: 2, n: 'yumurta' }, { q: 150, u: 'g', n: 'lor peyniri' }, { q: 100, u: 'g', n: 'süt (normal veya yüksek proteinli süt)' }, { q: 30, u: 'g', n: 'sade veya vanilyalı protein tozu, 1 ölçek (isteğe bağlı)' }, { q: 1, u: 'tatlı kaşığı', n: 'kabartma tozu' }, { q: 0.5, u: 'tatlı kaşığı', n: 'tarçın' }, { q: 1, u: 'tutam', n: 'tuz' }, { q: 1, u: 'tatlı kaşığı', n: 'tereyağı, tava için' }] },
    ],
    steps: [
      { t: 'Yulafı kaba koyup un kıvamına getirin. Daha ince doku isterseniz iki kez Turbo darbe ekleyin.', s: { time: '10 sn', speed: '9' } },
      { t: 'Muz, yumurta, lor peyniri, süt, kullanıyorsanız protein tozu, kabartma tozu, tarçın ve tuzu ekleyip pürüzsüz bir hamur elde edin. Protein tozu hamuru koyulaştırırsa 1–2 yemek kaşığı süt ekleyin.', s: { time: '20 sn', speed: '5' } },
      { t: 'Hamuru 5 dakika dinlendirin; yulaf sıvıyı çekip kıvamı koyulaşır.' },
      { t: 'Yapışmaz tavayı orta ateşte tereyağıyla ısıtın. Her pankek için 2 yemek kaşığı hamur dökün, her yüzü 1–2 dakika pişirin.' },
    ],
    tip: 'Normal süt yerine Pınar Protein Süt gibi yüksek proteinli bir süt kullanabilirsiniz. Üzerine süzme yoğurt ve ceviz eklerseniz protein daha da artar.',
    keywords: ['Thermomix pankek', 'protein pankek tarifi', 'yulaflı pankek'],
  },
  {
    slug: 'yuksek-proteinli-kakaolu-puding',
    cat: 'sporcu',
    title: 'Yüksek proteinli kakaolu puding',
    desc: 'Koyulaştırma modunda topaklanmadan pişen, lor peyniriyle protein değeri artırılmış kakaolu puding.',
    total: 15, active: 5, serves: 4, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Koyulaştırma', 'Manuel'], protein: 'Porsiyon başına yaklaşık 17 g protein; protein tozuyla yaklaşık 23 g',
    colors: ['#6b3f2a', '#a8673f', '#f6d6c9'],
    ingredients: [
      { items: [{ q: 500, u: 'g', n: 'süt (normal veya yüksek proteinli süt)' }, { q: 300, u: 'g', n: 'lor peyniri' }, { q: 2, n: 'yumurta' }, { q: 30, u: 'g', n: 'kakao' }, { q: 30, u: 'g', n: 'mısır nişastası' }, { q: 40, u: 'g', n: 'bal' }, { q: 1, u: 'tutam', n: 'tuz' }, { q: 30, u: 'g', n: 'kakaolu protein tozu, 1 ölçek (isteğe bağlı)' }] },
    ],
    steps: [
      { t: 'Protein tozu hariç tüm malzemeleri kaba koyun ve lor peyniri tamamen kaybolana kadar karıştırın.', s: { time: '30 sn', speed: '6' } },
      { t: 'Koyulaştırma modunu seçin ve kremamsı bir kıvam alana kadar pişirin.', s: { mode: 'Koyulaştırma', temp: '90 °C', time: '7 dk', speed: '3' } },
      { t: 'Protein tozu kullanıyorsanız pudingi kapta 3 dakika ılımaya bırakın, sonra tozu ekleyip karıştırın. Sıcakken eklenirse topaklanabilir.', s: { time: '20 sn', speed: '4' } },
      { t: 'Kaselere paylaştırın, yüzeyine streç film değdirip en az 2 saat buzdolabında soğutun.' },
    ],
    tip: 'Normal süt yerine Pınar Protein Süt gibi yüksek proteinli bir süt kullanırsanız protein biraz daha artar. Protein tozu tatlı olduğu için kullanıyorsanız balı azaltın.',
    keywords: ['Thermomix puding', 'protein puding tarifi', 'TM7 koyulaştırma'],
  },
  {
    slug: 'ricottali-citir-kuruyemis-kasesi',
    cat: 'sporcu',
    title: 'Ricottalı çıtır kuruyemiş kasesi',
    desc: 'TM7’de kavrulan badem, ceviz ve kabak çekirdeği; altında süzme yoğurtla çırpılmış ricotta. Şekersiz, düşük karbonhidratlı, doyurucu bir protein atıştırmalığı.',
    total: 15, active: 5, serves: 2, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Manuel', 'Ters dönüş'], protein: 'Porsiyon başına yaklaşık 32 g protein, 12 g karbonhidrat',
    colors: ['#c58b4a', '#f6efe3', '#7aa64b'],
    ingredients: [
      { group: 'Kuruyemiş', items: [{ q: 40, u: 'g', n: 'çiğ badem' }, { q: 30, u: 'g', n: 'ceviz içi' }, { q: 30, u: 'g', n: 'kabak çekirdeği içi' }, { q: 1, u: 'tatlı kaşığı', n: 'tarçın' }, { q: 1, u: 'tutam', n: 'tuz' }] },
      { group: 'Ricotta kreması', items: [{ q: 250, u: 'g', n: 'ricotta peyniri' }, { q: 200, u: 'g', n: 'süzme yoğurt' }, { q: 1, u: 'çay kaşığı', n: 'vanilya özü (isteğe bağlı)' }] },
    ],
    steps: [
      { t: 'Badem, ceviz ve kabak çekirdeğini kuru ve temiz kaba koyun. Ölçü kabını takmadan kavurun; kokusu çıkınca hazırdır.', s: { time: '8 dk', temp: '120 °C', speed: '1', rev: true } },
      { t: 'Tarçın ve tuzu ekleyip iri parçalar kalacak şekilde kırın.', s: { time: '2 sn', speed: '5' } },
      { t: 'Kuruyemişi bir tabağa yayıp soğumaya bırakın. Kabı silin.' },
      { t: 'Ricotta, süzme yoğurt ve vanilyayı kaba koyup pürüzsüz bir krema olana kadar çırpın.', s: { time: '20 sn', speed: '4' } },
      { t: 'Kremayı iki kaseye paylaştırın, üzerine kuruyemişi serpin.' },
    ],
    tip: 'Kuruyemişi üç kat hazırlayıp kavanozda saklayın; ricotta kremasıyla iki dakikada hazır bir ara öğün olur. Tatlı isterseniz yarım tatlı kaşığı bal yeter.',
    keywords: ['Thermomix protein atıştırmalık', 'ricotta tarifi', 'düşük karbonhidratlı tarif'],
  },
  {
    slug: 'esmerlestirilmis-tavuk-varomada-brokoli',
    cat: 'sporcu',
    title: 'Esmerleştirilmiş tavuk, Varoma’da brokoli',
    desc: 'Tavuk kuşbaşı önce esmerleştirme moduyla kızarır, sonra Varoma’da brokoliyle birlikte buharda pişmeyi tamamlar. Pilavsız, sade ve yüksek proteinli bir ana yemek.',
    total: 30, active: 10, serves: 2, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Esmerleştirme', 'Buharda pişirme', 'Manuel'], protein: 'Porsiyon başına yaklaşık 55 g protein, 10 g karbonhidrat',
    colors: ['#c58b4a', '#12a150', '#f6efe3'],
    ingredients: [
      { group: 'Tavuk', items: [{ q: 400, u: 'g', n: 'tavuk göğsü veya but, kuşbaşı' }, { q: 15, u: 'g', n: 'zeytinyağı' }, { q: 1, u: 'tatlı kaşığı', n: 'toz kırmızı biber' }, { q: 0.5, u: 'tatlı kaşığı', n: 'kekik' }, { q: 0.5, u: 'tatlı kaşığı', n: 'tuz' }] },
      { group: 'Varoma', items: [{ q: 300, u: 'g', n: 'brokoli, küçük çiçekler' }, { q: 1, n: 'kabak, yarım ay doğranmış' }, { q: 500, u: 'g', n: 'su' }] },
      { group: 'Yoğurtlu sos', items: [{ q: 1, u: 'diş', n: 'sarımsak' }, { q: 150, u: 'g', n: 'süzme yoğurt' }, { q: 1, u: 'tutam', n: 'tuz' }] },
    ],
    steps: [
      { t: 'Tavuğu kırmızı biber, kekik ve tuzla harmanlayın. Zeytinyağını ve tavuğu kaba koyun, esmerleştirin.', s: { mode: 'Esmerleştirme', temp: '160 °C', time: '8 dk' } },
      { t: 'Brokoli ve kabağı Varoma kabına yayın. Tavuğu Varoma tepsisine alın.' },
      { t: 'Kaba suyu ekleyin. Varoma’yı kapağın üzerine yerleştirip pişirin. Tavuğun içi tamamen beyazlamış olmalı.', s: { mode: 'Buharda pişirme', time: '15 dk', temp: 'Varoma', speed: '1' } },
      { t: 'Varoma’yı alın, kabı boşaltın. Sarımsağı doğrayın, yoğurdu ve tuzu ekleyip karıştırın.', s: { time: '10 sn', speed: '5' } },
      { t: 'Tavuğu ve sebzeleri tabaklara alın, sosla servis edin.' },
    ],
    tip: 'Haftalık hazırlık için tavuğu iki kat yapın; buzdolabında kapalı kapta 3 gün saklanır. Karbonhidrat ihtiyacınız olan günlerde yanına bulgur ekleyebilirsiniz.',
    keywords: ['Thermomix tavuk tarifi', 'yüksek proteinli tavuk', 'TM7 esmerleştirme'],
  },
  {
    slug: 'yavas-pisen-kusbasi-et-mantar-biber',
    cat: 'sporcu',
    title: 'Yavaş pişen kuşbaşı et, mantar ve biberle',
    desc: 'Dana kuşbaşı esmerleştirilir, ardından yavaş pişirme modunda mantar ve biberle lokum gibi olur. Siz başka işle uğraşırken TM7 karıştırır.',
    total: 135, active: 15, serves: 3, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Esmerleştirme', 'Yavaş pişirme', 'Ters dönüş'], protein: 'Porsiyon başına yaklaşık 45 g protein, 9 g karbonhidrat',
    colors: ['#6b3f2a', '#c58b4a', '#e8472e'],
    ingredients: [
      { group: 'Et', items: [{ q: 600, u: 'g', n: 'dana kuşbaşı (az yağlı)' }, { q: 20, u: 'g', n: 'zeytinyağı' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 0.5, u: 'tatlı kaşığı', n: 'karabiber' }] },
      { group: 'Sebze ve sos', items: [{ q: 1, n: 'kuru soğan, dörde bölünmüş' }, { q: 2, u: 'diş', n: 'sarımsak' }, { q: 250, u: 'g', n: 'kültür mantarı, dörde bölünmüş' }, { q: 2, n: 'yeşil biber, iri doğranmış' }, { q: 1, u: 'yemek kaşığı', n: 'domates salçası' }, { q: 200, u: 'g', n: 'sıcak su' }, { q: 1, u: 'tatlı kaşığı', n: 'kekik' }] },
    ],
    steps: [
      { t: 'Etin yarısını tuz ve karabiberle harmanlayıp yağın yarısıyla esmerleştirin; bir kaba alın. Aynısını kalan etle tekrarlayın.', s: { mode: 'Esmerleştirme', temp: '160 °C', time: '6 dk' } },
      { t: 'Soğan ve sarımsağı kaba koyup doğrayın.', s: { time: '4 sn', speed: '5' } },
      { t: 'Salçayı ekleyip kavurun.', s: { time: '2 dk', temp: '120 °C', speed: '1' } },
      { t: 'Eti, mantarı, biberi, sıcak suyu ve kekiği ekleyin. Bıçak kapağınız varsa takın. Yavaş pişirme moduyla pişirin.', s: { mode: 'Yavaş pişirme', temp: '98 °C', time: '2 sa', speed: 'Kaşık', rev: true } },
      { t: 'Bir parça eti deneyin; kolayca dağılıyorsa hazırdır. Yanına yoğurt veya yeşil salatayla servis edin.' },
    ],
    tip: 'Eti esmerleştirirken kabı doldurmayın; iki partide pişirmek suyunu salmadan renk almasını sağlar.',
    keywords: ['Thermomix et yemeği', 'kuşbaşı et tarifi', 'TM7 yavaş pişirme'],
  },
  {
    slug: 'varomada-levrek-ve-limonlu-bulgur',
    cat: 'coklu',
    title: 'Varoma’da levrek, sebze ve limonlu bulgur',
    desc: 'Altta bulgur, ortada sebzeler, üstte levrek. Üç katmanlı akşam yemeği aynı anda, tek seferde pişer.',
    total: 35, active: 10, serves: 2, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Buharda pişirme', 'Pişirme sepeti'],
    colors: ['#12a150', '#f0a58f', '#ffffff'],
    ingredients: [
      { group: 'Bulgur', items: [{ q: 150, u: 'g', n: 'pilavlık bulgur' }, { q: 700, u: 'g', n: 'su' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 10, u: 'g', n: 'tereyağı' }, { q: 0.5, n: 'limonun rendelenmiş kabuğu' }] },
      { group: 'Varoma', items: [{ q: 2, n: 'levrek fileto (yaklaşık 300 g)' }, { q: 1, n: 'kabak, yarım ay doğranmış' }, { q: 1, n: 'havuç, ince dilimlenmiş' }, { q: 150, u: 'g', n: 'brokoli, küçük çiçekler' }, { q: 0.5, n: 'limon, dilimlenmiş' }, { q: 10, u: 'g', n: 'zeytinyağı' }, { q: 1, u: 'tatlı kaşığı', n: 'kekik' }, { q: 0.5, u: 'tatlı kaşığı', n: 'tuz ve karabiber' }] },
    ],
    steps: [
      { t: 'Kaba suyu ve tuzu koyun. Bulguru pişirme sepetine alıp kaba yerleştirin.' },
      { t: 'Havuç ve kabağı Varoma kabına yayın. Varoma tepsisine ıslatılmış pişirme kâğıdı serip levrekleri koyun; zeytinyağı, kekik, tuz, karabiber ve limon dilimleriyle tatlandırın. Brokoliyi balıkların etrafına dizin.' },
      { t: 'Varoma’yı kapağın üzerine yerleştirip kapatın ve pişirin.', s: { mode: 'Buharda pişirme', time: '20 dk', temp: 'Varoma', speed: '4' } },
      { t: 'Levreğin eti beyazlayıp kolayca ayrılıyorsa hazırdır; gerekirse 3 dakika daha pişirin.' },
      { t: 'Varoma’yı ve sepeti çıkarın. Bulguru tereyağı ve limon kabuğuyla harmanlayıp balık ve sebzelerle servis edin.' },
    ],
    tip: 'Varoma’nın buhar deliklerini tamamen kapatmayın; buharın dolaşması pişirme süresini belirler.',
    keywords: ['Thermomix Varoma tarifi', 'buharda levrek', 'TM7 çoklu pişirme'],
  },
  {
    slug: 'kabak-corbasi-ve-buharda-hindi-kofte',
    cat: 'coklu',
    title: 'Kremalı kabak çorbası ve buharda hindi köfte',
    desc: 'Kapta çorba kaynarken Varoma’da köfteler pişer. 40 dakikada çorbalı, köfteli bir akşam sofrası.',
    total: 40, active: 15, serves: 4, servesLabel: 'kişilik', level: 'Orta',
    modes: ['Buharda pişirme', 'Manuel', 'Ters dönüş'],
    colors: ['#7aa64b', '#c58b4a', '#f1d9a8'],
    ingredients: [
      { group: 'Köfte', items: [{ q: 1, n: 'küçük kuru soğan' }, { q: 1, u: 'diş', n: 'sarımsak' }, { q: 4, u: 'dal', n: 'maydanoz' }, { q: 400, u: 'g', n: 'hindi kıyma' }, { q: 40, u: 'g', n: 'galeta unu' }, { q: 1, n: 'yumurta' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 0.5, u: 'tatlı kaşığı', n: 'kimyon' }] },
      { group: 'Çorba', items: [{ q: 1, n: 'kuru soğan' }, { q: 20, u: 'g', n: 'zeytinyağı' }, { q: 600, u: 'g', n: 'kabak, iri doğranmış' }, { q: 150, u: 'g', n: 'patates, küp' }, { q: 700, u: 'g', n: 'su' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 50, u: 'g', n: 'krema veya süzme yoğurt' }] },
    ],
    steps: [
      { t: 'Köfte için soğan, sarımsak ve maydanozu doğrayın.', s: { time: '5 sn', speed: '5' } },
      { t: 'Kıyma, galeta unu, yumurta, tuz ve kimyonu ekleyip yoğurun.', s: { time: '30 sn', speed: '3', rev: true } },
      { t: 'Ceviz büyüklüğünde köfteler yapıp Varoma kabına ve tepsisine aralıklı dizin. Kabı yıkayın.' },
      { t: 'Çorba için soğanı doğrayın, zeytinyağını ekleyip soteleyin.', s: { time: '3 dk', temp: '120 °C', speed: '1' } },
      { t: 'Kabak, patates, su ve tuzu ekleyin. Varoma’yı yerleştirip pişirin.', s: { mode: 'Buharda pişirme', time: '22 dk', temp: 'Varoma', speed: '1' } },
      { t: 'Varoma’yı alın. Ölçü kabını takın ve çorbayı hızı kademeli artırarak püre haline getirin.', s: { time: '1 dk', speed: '5→9' } },
      { t: 'Kremayı ekleyip karıştırın ve köftelerle servis edin.', s: { time: '10 sn', speed: '3' } },
    ],
    tip: 'Sıcak çorbayı püre yaparken hızı her zaman yavaşça artırın ve ölçü kabını yerinde tutun.',
    keywords: ['Thermomix çorba tarifi', 'buharda köfte', 'Varoma köfte'],
  },
  {
    slug: 'haftalik-hazirlik-tavuk-pirinc-sebze',
    cat: 'coklu',
    title: 'Haftalık hazırlık: tavuk, pirinç ve sebze',
    desc: 'Sepette pirinç, Varoma’da baharatlı tavuk ve sebzeler. Üç günlük öğle yemeği tek seferde hazır.',
    total: 40, active: 10, serves: 3, servesLabel: 'öğün', level: 'Kolay',
    modes: ['Buharda pişirme', 'Pişirme sepeti'], protein: 'Öğün başına yaklaşık 45 g protein',
    colors: ['#f4b740', '#12a150', '#ffffff'],
    ingredients: [
      { group: 'Pirinç', items: [{ q: 200, u: 'g', n: 'basmati pirinç, yıkanmış' }, { q: 900, u: 'g', n: 'su' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }] },
      { group: 'Varoma', items: [{ q: 450, u: 'g', n: 'tavuk göğsü, 1,5 cm dilim' }, { q: 1, u: 'yemek kaşığı', n: 'zeytinyağı' }, { q: 1, u: 'tatlı kaşığı', n: 'tatlı toz biber' }, { q: 0.5, u: 'tatlı kaşığı', n: 'sarımsak tozu' }, { q: 0.5, u: 'tatlı kaşığı', n: 'tuz' }, { q: 250, u: 'g', n: 'brokoli' }, { q: 2, n: 'havuç, dilimlenmiş' }] },
    ],
    steps: [
      { t: 'Kaba suyu ve tuzu koyun; pirinci pişirme sepetine alıp kaba yerleştirin.' },
      { t: 'Tavuğu yağ ve baharatlarla harmanlayıp Varoma kabına tek sıra yayın. Brokoli ve havucu Varoma tepsisine koyun.' },
      { t: 'Varoma’yı yerleştirip pişirin.', s: { mode: 'Buharda pişirme', time: '25 dk', temp: 'Varoma', speed: '4' } },
      { t: 'Tavuğun en kalın yerini kesip kontrol edin; içi pembe kalmamalı. Gerekirse 5 dakika daha pişirin.' },
      { t: 'Pirinç, tavuk ve sebzeyi üç saklama kabına paylaştırın; soğuduktan sonra buzdolabında 3 güne kadar saklayın.' },
    ],
    tip: 'Tavuğu bir gece önceden marine ederseniz buharda daha lezzetli olur.',
    keywords: ['meal prep Thermomix', 'haftalık yemek hazırlığı', 'Varoma tavuk'],
  },
  {
    slug: 'tek-kapta-domatesli-feslegenli-makarna',
    cat: 'hizli',
    title: 'Tek kapta domatesli fesleğenli makarna',
    desc: 'Makarna sosun içinde, ters dönüşle pişer. Süzme yok, ayrı tencere yok; 20 dakikada masada.',
    total: 20, active: 5, serves: 3, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Manuel', 'Ters dönüş'],
    colors: ['#e8472e', '#f4b740', '#12a150'],
    ingredients: [
      { items: [{ q: 30, u: 'g', n: 'parmesan, parçalar' }, { q: 2, u: 'diş', n: 'sarımsak' }, { q: 20, u: 'g', n: 'zeytinyağı' }, { q: 400, u: 'g', n: 'konserve doğranmış domates' }, { q: 600, u: 'g', n: 'su' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 250, u: 'g', n: 'kısa makarna (penne veya burgu)' }, { q: 10, u: 'yaprak', n: 'taze fesleğen' }] },
    ],
    steps: [
      { t: 'Parmesanı rendeleyip bir kaseye alın.', s: { time: '10 sn', speed: '10' } },
      { t: 'Sarımsağı doğrayın, zeytinyağını ekleyip soteleyin.', s: { time: '2 dk', temp: '120 °C', speed: '1' } },
      { t: 'Domates, su ve tuzu ekleyip kaynatın.', s: { time: '5 dk', temp: '100 °C', speed: '1' } },
      { t: 'Makarnayı kapak deliğinden ekleyin ve paket süresine 1 dakika ekleyerek pişirin.', s: { time: '11 dk', temp: '100 °C', speed: '1', rev: true } },
      { t: 'Fesleğeni ve parmesanın yarısını karıştırıp kalan parmesanla servis edin.' },
    ],
    tip: 'Makarnanın paket süresi farklıysa süreyi ona göre ayarlayın; sos fazla koyulaşırsa 50 g sıcak su ekleyin.',
    keywords: ['Thermomix makarna', 'tek kapta makarna', 'hızlı akşam yemeği'],
  },
  {
    slug: '25-dakikada-mercimek-corbasi',
    cat: 'hizli',
    title: '25 dakikada mercimek çorbası',
    desc: 'Klasik kırmızı mercimek çorbası, doğramadan püreye kadar tek kapta. Üstüne pul biberli tereyağı.',
    total: 25, active: 5, serves: 4, servesLabel: 'kişilik', level: 'Kolay',
    modes: ['Manuel'],
    colors: ['#f4b740', '#e8472e', '#fff3d6'],
    ingredients: [
      { group: 'Çorba', items: [{ q: 1, n: 'kuru soğan, ikiye bölünmüş' }, { q: 1, n: 'havuç, parçalar' }, { q: 20, u: 'g', n: 'zeytinyağı' }, { q: 200, u: 'g', n: 'kırmızı mercimek, yıkanmış' }, { q: 1, n: 'küçük patates, küp' }, { q: 1000, u: 'g', n: 'su veya sebze suyu' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 0.5, u: 'tatlı kaşığı', n: 'kimyon' }] },
      { group: 'Servis', items: [{ q: 20, u: 'g', n: 'tereyağı' }, { q: 1, u: 'tatlı kaşığı', n: 'pul biber' }, { q: 1, n: 'limon' }] },
    ],
    steps: [
      { t: 'Soğan ve havucu doğrayın, kenarları spatulayla indirin.', s: { time: '5 sn', speed: '5' } },
      { t: 'Zeytinyağını ekleyip soteleyin.', s: { time: '3 dk', temp: '120 °C', speed: '1' } },
      { t: 'Mercimek, patates, su, tuz ve kimyonu ekleyip pişirin.', s: { time: '20 dk', temp: '100 °C', speed: '1' } },
      { t: 'Ölçü kabını takın ve hızı kademeli artırarak pürüzsüz hale getirin.', s: { time: '1 dk', speed: '5→9' } },
      { t: 'Küçük bir tavada tereyağını eritip pul biberi ekleyin; çorbanın üzerine gezdirip limonla servis edin.' },
    ],
    tip: 'Daha akışkan bir çorba için püre aşamasında 100 g sıcak su ekleyin.',
    keywords: ['Thermomix mercimek çorbası', 'mercimek çorbası tarifi', 'hızlı çorba'],
  },
  {
    slug: '5-dakikada-humus',
    cat: 'hizli',
    title: '5 dakikada pürüzsüz humus',
    desc: 'Buzlu su ve TM7’nin yüksek devriyle kremamsı humus. Meze, kahvaltı veya antrenman sonrası atıştırmalık.',
    total: 5, active: 5, serves: 6, servesLabel: 'kişilik meze', level: 'Kolay',
    modes: ['Manuel', 'Turbo'],
    colors: ['#f1d9a8', '#c58b4a', '#e8472e'],
    ingredients: [
      { items: [{ q: 1, u: 'diş', n: 'sarımsak' }, { q: 400, u: 'g', n: 'haşlanmış nohut, süzülmüş' }, { q: 80, u: 'g', n: 'tahin' }, { q: 40, u: 'g', n: 'limon suyu' }, { q: 1, u: 'tatlı kaşığı', n: 'tuz' }, { q: 0.5, u: 'tatlı kaşığı', n: 'kimyon' }, { q: 60, u: 'g', n: 'buzlu su' }, { q: 20, u: 'g', n: 'zeytinyağı, servis için' }] },
    ],
    steps: [
      { t: 'Sarımsağı doğrayın.', s: { time: '3 sn', speed: '7' } },
      { t: 'Nohut, tahin, limon suyu, tuz ve kimyonu ekleyip çekin; spatulayla kenarları indirin.', s: { time: '1 dk', speed: '9' } },
      { t: 'Buzlu suyu kapak deliğinden yavaşça ekleyerek pürüzsüzleştirin. Gerekirse iki kez Turbo darbe ekleyin.', s: { time: '1 dk', speed: '9' } },
      { t: 'Tabağa yayıp zeytinyağı ve biraz kimyonla servis edin.' },
    ],
    tip: 'Nohut kabuklarını soyarsanız humus daha da ipeksi olur.',
    keywords: ['Thermomix humus', 'humus tarifi', '5 dakikalık tarif'],
  },
];

// Tarif miktarlarını okunur yazar. Kesir işareti kullanılmaz (½ gibi):
// gram/ml ondalıkla ("7,5 g"), kaşık ve adet "yarım/çeyrek" kelimesiyle, tutam en az 1.
const nf = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
const roundTo = (n: number, step: number) => Math.round(n / step) * step;
const words = (n: number) => (n === 0.5 ? 'yarım' : n === 0.25 ? 'çeyrek' : n === 0.75 ? 'üç çeyrek' : nf(n));

export function fmtQty(q: number | undefined, u?: string): string {
  if (q === undefined || !q) return '';
  const unit = (u ?? '').toLowerCase();
  if (/^(g|ml|kg|l)$/.test(unit)) {
    const r = q >= 100 ? roundTo(q, 5) : q >= 10 ? Math.round(q) : Math.max(0.5, roundTo(q, 0.5));
    return nf(r);
  }
  if (unit === 'tutam') return nf(Math.max(1, Math.round(q)));
  if (/kaşığı|bardak|su bardağı/.test(unit)) return words(Math.max(0.25, roundTo(q, 0.25)));
  // adet, diş, dal ve birimsiz sayımlar
  const r = q < 1 ? Math.max(0.5, roundTo(q, 0.5)) : q < 2 ? roundTo(q, 0.5) : Math.round(q);
  return words(r);
}

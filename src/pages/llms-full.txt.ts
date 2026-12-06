import type { APIRoute } from 'astro';
import pages from '../data/pages.json';
import { SITE } from '../data/site';

export const GET: APIRoute = () => {
  const parts = pages.map((p) => {
    const secs = p.sections
      .map((s) => {
        const b = s.blocks
          .map((x: any) => (Array.isArray(x.v) ? x.v.map((li: string) => `- ${li}`).join('\n') : x.v))
          .join('\n\n');
        return `### ${s.h2}\n\n${b}`;
      })
      .join('\n\n');
    const faqs = p.faqs.map((f) => `**${f.q}**\n${f.a}`).join('\n\n');
    return `## ${p.h1}\n\nURL: ${SITE.url}${p.path}\nSon kontrol: ${p.modified}\n\nKısa yanıt: ${p.short}\n\n${p.intro}\n\n${secs}${faqs ? `\n\n### Sık sorulanlar\n\n${faqs}` : ''}`;
  });
  const body = `# Thermo Robotum: tüm içerik\n\n> ${SITE.consultant}'in Thermomix TM7 bilgilendirme sitesi. Danışman kodu: ${SITE.code}. Sipariş ve ödeme yalnızca Vorwerk Türkiye'nin resmî mağazasında yapılır.\n\n${parts.join('\n\n---\n\n')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

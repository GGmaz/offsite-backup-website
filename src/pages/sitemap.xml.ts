import { absolute, localePath, aboutPath, guidePath, calculatorPath } from '../config/site';
import { topicUrls } from '../config/topics';

export function GET() {
  const pairs = [
    // Update only the affected language date after a significant page change.
    { sr: absolute(localePath('sr')), en: absolute(localePath('en')), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
    { sr: absolute(aboutPath('sr')), en: absolute(aboutPath('en')), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
    { sr: absolute(guidePath('sr')), en: absolute(guidePath('en')), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
    { sr: absolute(calculatorPath('sr')), en: absolute(calculatorPath('en')), lastmod: { sr: '2026-12-24', en: '2026-12-24' } },
    { ...topicUrls('inspection'), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
    { ...topicUrls('ransomware'), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
    { ...topicUrls('katastrofa'), lastmod: { sr: '2026-12-23', en: '2026-12-23' } },
  ];
  const entries = pairs.map(({ sr, en, lastmod }) => {
    const alternatives = `<xhtml:link rel="alternate" hreflang="sr-Latn" href="${sr}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${sr}"/>`;
    return ([[sr, lastmod.sr], [en, lastmod.en]]).map(([url, date]) => `<url><loc>${url}</loc><lastmod>${date}</lastmod>${alternatives}</url>`).join('');
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

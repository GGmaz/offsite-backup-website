import { absolute, localePath } from '../config/site';
import { topicUrls } from '../config/topics';

export function GET() {
  const pairs = [
    { sr: absolute(localePath('sr')), en: absolute(localePath('en')) },
    topicUrls('inspection'), topicUrls('ransomware'), topicUrls('katastrofa'),
  ];
  const entries = pairs.map(({ sr, en }) => {
    const alternatives = `<xhtml:link rel="alternate" hreflang="sr-Latn" href="${sr}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${sr}"/>`;
    return [sr, en].map(url => `<url><loc>${url}</loc>${alternatives}</url>`).join('');
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

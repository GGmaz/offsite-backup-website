export interface Content {
  title: string; description: string; skip: string; navLabel: string; menu: string; close: string;
  nav: [string, string, string, string]; quote: string;
  hero: { displayTitle: string; how: string; mobileHow: string; mobilePricing: string; features: {title: string; text: string}[]; cards: string[]; eyebrow: string; title: string; text: string; pricing: string; };
  about: { eyebrow: string; title: string; text: string; steps: {title: string; text: string}[] };
  benefits: { eyebrow: string; title: string; text: string; cards: {title: string; text: string}[] };
  technical: { eyebrow: string; title: string; text: string; diagram: string[]; description: string; items: {title: string; text: string}[] };
  pricing: { customCapacity?: { title: string; text: string; cta: string }; eyebrow: string; title: string; text: string; recommended: string; month: string; upTo: string; storage: string; retention: string; from: string; to: string; retentions: [string, string, string]; gui: string; included: string; cli: string; disk: string; incident: string; annual: string; setup: string; free: string; choose: string; descriptions: string[] };
  faq: { eyebrow: string; title: string; items: {question: string; answer: string}[] };
  references: { title: string; text: string; newTab: string };
  contact: { eyebrow: string; title: string; text: string; details: string[]; pending: string; notice: string; privacy: string; privacyLink: string; sending: string; success: string; error: string; uncertain: string; required: string; name: string; company: string; email: string; phone: string; package: string; consultation: string; message: string; send: string };
  footer: { description: string; pending: string; top: string; languages: string; copyright: string };
}

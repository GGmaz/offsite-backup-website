import { path } from '../config/site';

export const audiences = {
  eyebrow: "LAN-ICT BACKUP",
  title: "Za koga je namenjen naš backup?",
  cards: [
    {
      icon: "video",
      title: "Tehnički pregledi",
      text: "Za preuzimanje snimaka tehničkog pregleda razvili smo poseban softver. Recite nam koliko snimaka nastaje dnevno i koliko dugo ih čuvate da bismo procenili potreban prostor.",
      action: "Backup snimaka tehničkog pregleda",
      href: path("backup-snimaka-tehnickog-pregleda/"),
    },
    {
      icon: "shield",
      title: "Auto-kuće i auto-placevi",
      text: "Rezervna kopija snimaka video-nadzora na udaljenoj lokaciji pomaže ako se lokalni snimač pokvari. Pošaljite nam model uređaja da proverimo kako se snimci mogu preuzeti.",
      action: "Proverite kompatibilnost",
      href: "#contact",
    },
    {
      icon: "server",
      title: "Poslovni korisnici",
      text: "Čuvajte šifrovane kopije poslovnih dokumenata i drugih važnih podataka van firme. Uporedite pakete prema kapacitetu, periodu čuvanja i načinu oporavka.",
      action: "Pogledajte pakete",
      href: "#pricing",
    },
  ],
} as const;

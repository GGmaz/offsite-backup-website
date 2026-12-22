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

export const englishAudiences = {
  eyebrow: "LAN-ICT BACKUP",
  title: "Who is our backup service for?",
  cards: [
    {
      icon: "video",
      title: "Vehicle inspection centres",
      text: "We developed software to collect vehicle inspection footage. Tell us how much footage you record each day and how long you keep it so we can estimate your storage needs.",
      action: "Vehicle inspection video backup",
      href: path("en/vehicle-inspection-video-backup/"),
    },
    {
      icon: "shield",
      title: "Car dealerships and sales lots",
      text: "An offsite copy of your CCTV footage helps if your recorder fails. Send us the model number so we can check how to retrieve the recordings.",
      action: "Check compatibility",
      href: "#contact",
    },
    {
      icon: "server",
      title: "Businesses",
      text: "Keep encrypted copies of business documents and other important data offsite. Compare packages by storage capacity, retention period and recovery options.",
      action: "Compare packages",
      href: "#pricing",
    },
  ],
} as const;

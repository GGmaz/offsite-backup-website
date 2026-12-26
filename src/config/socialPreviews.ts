import type { PageKey } from './pageLabels';
import type { Locale } from './site';

interface SocialPreview {
  title: string;
  description: string;
  imageAlt: string;
}

export const socialPreviews = {
  home: {
    sr: {
      title: 'Offsite backup za firme',
      description: 'Kako LAN-ICT čuva šifrovanu kopiju vaših podataka na udaljenoj lokaciji.',
      imageAlt: 'Backup van vaše firme, uz ilustraciju servera i štita.',
    },
    en: {
      title: 'Offsite backup for businesses',
      description: 'See how LAN-ICT keeps an encrypted copy of your data at a separate location.',
      imageAlt: 'Offsite backup for business, with a server and shield illustration.',
    },
  },
  inspection: {
    sr: {
      title: 'Backup snimaka tehničkog pregleda',
      description: 'Kako se snimci prikupljaju, šalju na drugu lokaciju i vraćaju po potrebi.',
      imageAlt: 'Sačuvajte snimke pregleda, uz ilustraciju kamere i automobila.',
    },
    en: {
      title: 'Vehicle inspection video backup',
      description: 'See how footage is collected, sent offsite and restored when needed.',
      imageAlt: 'Back up inspection footage, with a camera and car illustration.',
    },
  },
  calculator: {
    sr: {
      title: 'Kalkulator backupa video-snimaka',
      description: 'Procenite potreban prostor i vreme prenosa pri vašoj brzini interneta.',
      imageAlt: 'Koliko prostora treba za vaše snimke? Ilustracija merača i diska.',
    },
    en: {
      title: 'Video backup calculator',
      description: 'Estimate storage needs and transfer time at your upload speed.',
      imageAlt: 'How much storage do you need? An illustration of a gauge and drive.',
    },
  },
  guide: {
    sr: {
      title: 'Vodič za backup podataka',
      description: 'Šta kopirati, gde čuvati kopije i kako proveriti da li možete da vratite podatke.',
      imageAlt: 'Odakle početi sa backupom? Ilustracija otvorenog priručnika.',
    },
    en: {
      title: 'Data backup guide',
      description: 'Learn what to back up, where to keep copies and how to test recovery.',
      imageAlt: 'Where to start with backups? An illustration of an open guidebook.',
    },
  },
  ransomware: {
    sr: {
      title: 'Šta ako ransomware zaključa fajlove?',
      description: 'Saznajte kako ranija kopija podataka može da pomogne pri oporavku posle napada.',
      imageAlt: 'Zaštita od ransomware napada, uz ilustraciju dokumenta i katanca.',
    },
    en: {
      title: 'What if ransomware locks your files?',
      description: 'Learn how an earlier backup can help you recover after an attack.',
      imageAlt: 'Protection against ransomware, with a file and padlock illustration.',
    },
  },
  katastrofa: {
    sr: {
      title: 'Kako vratiti podatke posle gubitka opreme?',
      description: 'Pogledajte kako se koristi udaljena kopija posle požara, poplave ili krađe.',
      imageAlt: 'Oporavak posle katastrofe, uz ilustraciju strelice oko baze podataka.',
    },
    en: {
      title: 'How do you restore data after losing equipment?',
      description: 'See how to use an offsite backup after a fire, flood or theft.',
      imageAlt: 'Disaster recovery, with a circular arrow around a database.',
    },
  },
  about: {
    sr: {
      title: 'O nama · LAN-ICT',
      description: 'Upoznajte firmu koja pruža uslugu offsite backupa i razvija softver za prikupljanje snimaka.',
      imageAlt: 'Ko stoji iza usluge? Ilustracija tri povezane osobe.',
    },
    en: {
      title: 'About LAN-ICT',
      description: 'Meet the company that provides offsite backup and develops software to collect video footage.',
      imageAlt: 'Who’s behind the service? An illustration of three connected people.',
    },
  },
} satisfies Record<PageKey, Record<Locale, SocialPreview>>;

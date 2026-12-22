import { absolute, path } from './site';

export const topics = {
  "inspection": [
    "backup-snimaka-tehnickog-pregleda",
    "vehicle-inspection-video-backup"
  ],
  "ransomware": [
    "zastita-podataka-od-ransomware-napada",
    "ransomware-protection"
  ],
  "katastrofa": [
    "oporavak-podataka-posle-katastrofe",
    "disaster-recovery"
  ]
} as const;

export function topicUrls(topic: keyof typeof topics) {
  const [sr, en] = topics[topic];
  return { sr: absolute(path(sr + '/')), en: absolute(path('en/' + en + '/')) };
}

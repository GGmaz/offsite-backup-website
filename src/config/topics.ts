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

export function topicPaths(topic: keyof typeof topics) {
  const [sr, en] = topics[topic];
  return { sr: path(sr + '/'), en: path('en/' + en + '/') };
}

export function topicUrls(topic: keyof typeof topics) {
  const { sr, en } = topicPaths(topic);
  return { sr: absolute(sr), en: absolute(en) };
}

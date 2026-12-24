import { packages } from '../content/packages';
import type { Locale } from '../config/site';

export const defaults = {
  daily: '20', cameras: '4', bitrate: '2', recording: '8', days: '365', reserve: '0', uploadMbps: '10',
};
export type CalculatorField = keyof typeof defaults;
export type CalculatorMode = 'daily' | 'cameras';
type InputValues = Record<CalculatorField, string>;

const dailyFields = ['daily', 'days', 'reserve', 'uploadMbps'] as const;
const cameraFields = ['cameras', 'bitrate', 'recording', 'days', 'reserve', 'uploadMbps'] as const;
const positive = (value: number) => value > 0;
const whole = (value: number) => Number.isSafeInteger(value) && positive(value);
const hours = (value: number) => positive(value) && value <= 24;
export const fieldRules = {
  daily: { validate: positive, error: 'positive' },
  cameras: { validate: whole, error: 'whole' },
  bitrate: { validate: positive, error: 'positive' },
  recording: { validate: hours, error: 'hours' },
  days: { validate: whole, error: 'whole' },
  reserve: { validate: (value: number) => value >= 0 && value <= 100, error: 'reserve' },
  uploadMbps: { validate: positive, error: 'positive' },
} as const;

const [basic, standard, premium] = packages;
export const standardRetention = 365;
export const packageLimit = premium.storageMax;
const thresholds = [Number(basic.storage), Number(standard.storage), packageLimit];
const within = (value: number, limit: number) => value <= limit + Number.EPSILON * limit * 8;

function parse(raw: string) {
  const value = raw.trim();
  if (!/^(?:\d+(?:[,.]\d*)?|[,.]\d+)$/.test(value)) return NaN;
  return Number(value.replace(',', '.'));
}

function fit(total: number, days: number) {
  if (!within(total, packageLimit)) return { packageId: 'consultation', reason: 'over' } as const;
  if (days === standardRetention) {
    return within(total, Number(standard.storage))
      ? { packageId: standard.id, reason: 'standard' } as const
      : { packageId: premium.id, reason: 'premium' } as const;
  }
  if (days < standardRetention && within(total, Number(basic.storage))) {
    return { packageId: basic.id, reason: 'basic' } as const;
  }
  if (days > standardRetention) return { packageId: premium.id, reason: 'extended' } as const;
  return { packageId: 'consultation', reason: 'retention' } as const;
}

export function estimateVideoBackup(mode: CalculatorMode, inputs: InputValues) {
  const activeFields = mode === 'daily' ? dailyFields : cameraFields;
  const values = {
    daily: parse(inputs.daily), cameras: parse(inputs.cameras), bitrate: parse(inputs.bitrate),
    recording: parse(inputs.recording), days: parse(inputs.days), reserve: parse(inputs.reserve), uploadMbps: parse(inputs.uploadMbps),
  };
  const invalid = activeFields.filter(field => !Number.isFinite(values[field]) || !fieldRules[field].validate(values[field]));
  if (invalid.length) return { invalid, estimate: null };

  const { cameras, bitrate, recording, days, reserve, uploadMbps } = values;
  const secondsPerHour = 3600;
  const megabitsPerGigabyte = 8000;
  const daily = mode === 'daily' ? values.daily : cameras * bitrate * recording * secondsPerHour / megabitsPerGigabyte;
  const storage = daily * days / 1000;
  const total = storage * (1 + reserve / 100);
  const uploadSeconds = daily * megabitsPerGigabyte / uploadMbps;
  return { invalid, estimate: { daily, storage, total, days, reserve, uploadMbps, uploadSeconds, fit: fit(total, days) } };
}

export function formatCalculatorNumber(value: number, locale: Locale, digits = 2) {
  const format = new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'sr-Latn-RS', { maximumFractionDigits: digits });
  const minimum = 10 ** -digits;
  return value > 0 && value < minimum ? '< ' + format.format(minimum) : format.format(value);
}

export function formatStorage(total: number, locale: Locale) {
  const threshold = thresholds.find(limit => !within(total, limit) && Math.round(total * 1000) / 1000 === limit);
  return (threshold ? '> ' + formatCalculatorNumber(threshold, locale, 3) : formatCalculatorNumber(total, locale, 3)) + ' TB';
}

export const fullDaySeconds = 24 * 60 * 60;

export function formatUploadTime(seconds: number, locale: Locale) {
  if (seconds < 60) return '< 1 min';
  const minutes = Math.ceil(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  const parts = [];
  if (hours) parts.push(formatCalculatorNumber(hours, locale, 0) + ' h');
  if (remainder) parts.push(remainder + ' min');
  return parts.join(' ');
}

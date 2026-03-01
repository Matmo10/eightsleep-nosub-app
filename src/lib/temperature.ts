import { RAW_TO_FAHRENHEIT_MAP } from "~/server/eight/constants";

const entries = Object.entries(RAW_TO_FAHRENHEIT_MAP)
  .map(([raw, f]) => ({ raw: Number(raw), fahrenheit: f }))
  .sort((a, b) => a.raw - b.raw);

const fahrenheitToRawMap = new Map<number, number>();
for (const { raw, fahrenheit } of entries) {
  fahrenheitToRawMap.set(fahrenheit, raw);
}

export const VALID_FAHRENHEIT_VALUES = entries.map(e => e.fahrenheit);
export const MIN_FAHRENHEIT = VALID_FAHRENHEIT_VALUES[0]!;
export const MAX_FAHRENHEIT = VALID_FAHRENHEIT_VALUES.at(-1)!;

export function rawToFahrenheit(raw: number): number {
  let closest = entries[0]!;
  for (const entry of entries) {
    if (Math.abs(entry.raw - raw) < Math.abs(closest.raw - raw)) {
      closest = entry;
    }
  }
  return closest.fahrenheit;
}

export function fahrenheitToRaw(fahrenheit: number): number {
  const direct = fahrenheitToRawMap.get(fahrenheit);
  if (direct !== undefined) return direct;
  let closest = entries[0]!;
  for (const entry of entries) {
    if (Math.abs(entry.fahrenheit - fahrenheit) < Math.abs(closest.fahrenheit - fahrenheit)) {
      closest = entry;
    }
  }
  return closest.raw;
}

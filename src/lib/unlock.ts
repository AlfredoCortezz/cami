import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const ADVENT_TIMEZONE = "America/El_Salvador";
export const ADVENT_YEAR = 2026;
export const ADVENT_MONTH = 12; // December
export const TEMPORARY_REVIEW_ALL_CARDS = false;

export function getNowInAdventTz(now?: Date) {
  return dayjs(now ?? new Date()).tz(ADVENT_TIMEZONE);
}

/** Returns how many days are unlocked (0-31) based on real date in El Salvador. */
export function getUnlockedDayCount(now?: Date): number {
  const d = getNowInAdventTz(now);
  const year = d.year();
  const month = d.month() + 1; // 1-12
  const date = d.date();
  if (year < ADVENT_YEAR || (year === ADVENT_YEAR && month < ADVENT_MONTH)) return 0;
  if (year > ADVENT_YEAR || (year === ADVENT_YEAR && month > ADVENT_MONTH)) return 31;
  // December 2026
  return Math.max(0, Math.min(31, date));
}

export function isDayUnlocked(day: number, now?: Date): boolean {
  return getUnlockedDayCount(now) >= day;
}

export function msUntilNextUnlock(now?: Date): number {
  const d = getNowInAdventTz(now);
  const nextMidnight = d.add(1, "day").startOf("day");
  return Math.max(0, nextMidnight.diff(d));
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${h}h ${pad(m)}m ${pad(s)}s`;
}

export function unlockDateLabel(day: number): string {
  return `${day} de diciembre de 2026`;
}

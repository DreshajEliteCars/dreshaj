export const FEATURED_MAKES = ["BMW", "Mercedes-Benz", "Audi", "Volkswagen"];
export const FEATURED_POOL_SIZE = 24;

/** Stable throughout a Budapest calendar day, including DST transitions. */
export function featuredDayIndex(now = new Date()): number {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Europe/Budapest", year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(now);
  const part = (name: string) => Number(parts.find(value => value.type === name)?.value);
  return Math.floor(Date.UTC(part("year"), part("month") - 1, part("day")) / 86400000);
}

/** Rotate within each brand's recent inventory; empty brands are skipped. */
export function selectDailyFeatured<T>(pools: T[][], now = new Date()): T[] {
  const day = featuredDayIndex(now);
  // Move opposite to newest-first inventory prepends. Advancing the index
  // with the day would keep selecting yesterday's car when one new car arrives.
  return pools.flatMap(pool => pool.length ? [pool[(pool.length - day % pool.length) % pool.length]] : []);
}

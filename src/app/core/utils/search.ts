/** Lower-cases and trims so "  SHAILPUTRI " and "shailputri" compare equal. Devanagari is left intact. */
export function normaliseText(value: string): string {
  return value.normalize('NFC').trim().toLowerCase();
}

/** True when every word of the query appears somewhere in the given fields. An empty query matches everything. */
export function matchesQuery(query: string, fields: readonly (string | undefined)[]): boolean {
  const words = normaliseText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return true;
  }
  const haystack = normaliseText(fields.filter((f): f is string => !!f).join(' '));
  return words.every((word) => haystack.includes(word));
}

/** Reads "3" or "day 3" (any case) and returns the day number, or null if the text is not a day query. */
export function parseDayQuery(query: string): number | null {
  const match = /^(?:day\s*)?([1-9])$/i.exec(normaliseText(query));
  return match ? Number(match[1]) : null;
}

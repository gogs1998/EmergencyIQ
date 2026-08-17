/**
 * Parse an ISO-8601 duration (PnDTnHnMnS). The engine has no clinical
 * default. Unparseable values fail closed — including TODO(clinical).
 */
export function parseIsoDurationMs(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "TODO(clinical)") {
    return null;
  }
  const match = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/.exec(
    trimmed,
  );
  if (!match) {
    return null;
  }
  const days = match[1] ? Number(match[1]) : 0;
  const hours = match[2] ? Number(match[2]) : 0;
  const minutes = match[3] ? Number(match[3]) : 0;
  const seconds = match[4] ? Number(match[4]) : 0;
  if (days + hours + minutes + seconds === 0) {
    return null;
  }
  return (((days * 24 + hours) * 60 + minutes) * 60 + seconds) * 1000;
}

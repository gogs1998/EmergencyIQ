const TODO = "TODO(clinical)";

export function isTodoClinical(value: unknown): boolean {
  return typeof value === "string" && value.trim() === TODO;
}

export function collectTodoClinical(value: unknown, path = ""): string[] {
  if (isTodoClinical(value)) {
    return [path || "(root)"];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, i) =>
      collectTodoClinical(item, path ? `${path}[${i}]` : `[${i}]`),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      collectTodoClinical(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

export function hasTodoClinical(value: unknown): boolean {
  return collectTodoClinical(value).length > 0;
}

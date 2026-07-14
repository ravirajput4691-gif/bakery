/**
 * Minimal, dependency-free sanitisation for user-submitted text.
 * Strips HTML tags and control characters so that form input can
 * never inject markup or scripts when later rendered (e.g. in an
 * admin dashboard) or stored.
 *
 * This is defence-in-depth alongside zod validation — validation
 * checks *shape*, sanitisation checks *content safety*.
 */
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "") // strip HTML tags
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "") // strip control chars
    .trim();
}

export function sanitizeObjectStrings<T extends Record<string, unknown>>(obj: T): T {
  const result: Record<string, unknown> = { ...obj };
  for (const key of Object.keys(result)) {
    const value = result[key];
    if (typeof value === "string") {
      result[key] = sanitizeText(value);
    }
  }
  return result as T;
}

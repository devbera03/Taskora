/**
 * Server-safe text sanitization.
 * Mirrors the dompurify configuration used on the client
 * (ALLOWED_TAGS: [], ALLOWED_ATTR: []) by stripping all markup,
 * including script/style bodies, before storing user input.
 */
export function sanitizeText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
}

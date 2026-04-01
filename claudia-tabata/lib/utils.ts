/**
 * Converts a title string into a URL-friendly slug.
 * Pure synchronous utility — safe for use in Client Components.
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")                      // decompose accented chars
    .replace(/[\u0300-\u036f]/g, "")       // strip diacritics (é → e, etc.)
    .replace(/[^a-z0-9\s-]/g, "")         // remove non-alphanumeric
    .trim()
    .replace(/\s+/g, "-")                  // spaces → hyphens
    .replace(/-+/g, "-");                  // collapse multiple hyphens
}

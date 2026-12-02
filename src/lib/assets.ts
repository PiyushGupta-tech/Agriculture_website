/**
 * Prefix for files in /public. Empty in local dev; "/Agriculture_website" when
 * building for GitHub Pages (set in next.config.ts via NEXT_PUBLIC_BASE_PATH).
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Resolve a root-relative public asset path, e.g. asset("/crops/okra.jpg") */
export function asset(path: string) {
  return `${BASE_PATH}${path}`;
}

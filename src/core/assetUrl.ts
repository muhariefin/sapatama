/**
 * Resolves a file inside `public/` safely across root hosting (`/`) and
 * GitHub Pages project subpaths (`https://<user>.github.io/<repo>/`).
 */
export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

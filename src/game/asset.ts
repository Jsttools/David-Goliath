/** Public files. Dev is `/`, GitHub Pages is `/David-Goliath/`. */
export function sceneSrc(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return `${prefix}${path.replace(/^\//, "")}`;
}

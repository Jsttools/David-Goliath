const KEY = "david-goliath-type";

export const TYPE_MIN = -2;
export const TYPE_MAX = 4;

export function readTypeStep() {
  if (typeof localStorage === "undefined") return 0;
  const raw = Number(localStorage.getItem(KEY));
  if (!Number.isFinite(raw)) return 0;
  return Math.min(TYPE_MAX, Math.max(TYPE_MIN, Math.round(raw)));
}

export function applyTypeStep(step: number) {
  if (typeof document === "undefined") return;
  document.documentElement.style.fontSize = `${100 + step * 12.5}%`;
  try {
    localStorage.setItem(KEY, String(step));
  } catch {
    /* private mode */
  }
}

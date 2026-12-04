/** The page a click is navigating to, until that page renders. A new object per click. */
export type PendingNavigation = { path: string };

let pending: PendingNavigation | null = null;
const listeners = new Set<() => void>();

export function setPendingNavigation(path: string | null) {
  if (path === null && pending === null) return;
  pending = path === null ? null : { path };
  listeners.forEach((listener) => listener());
}

export function getPendingNavigation() {
  return pending;
}

export function subscribePendingNavigation(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

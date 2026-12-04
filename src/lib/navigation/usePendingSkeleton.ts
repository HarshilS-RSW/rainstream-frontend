"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { getPendingNavigation, setPendingNavigation, subscribePendingNavigation, type PendingNavigation } from "@/lib/navigation/pending";
import { skeletonKind, type SkeletonKind } from "@/lib/navigation/skeleton-kind";

/** Quick navigations (prefetched pages) finish before this, so they never flash a skeleton. */
const SHOW_AFTER_MS = 300;
/** A navigation that never completes (offline, cancelled by the browser) must not leave the skeleton up. */
const GIVE_UP_AFTER_MS = 15000;

const isFileOrWordpressPath = /^\/(wp-admin|wp-content|wp-includes|wp-json|feed)(\/|$)|\.[a-z0-9]{2,5}$/i;

/**
 * Plain anchors (links inside WordPress-rendered HTML) load the next page in full; the current page stays on screen
 * until the response arrives, so the skeleton is shown for those too. next/link clicks report through NavLink.
 */
function pendingPathForClick(event: MouseEvent): string | null {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const anchor = (event.target as Element | null)?.closest?.("a[href]");
  if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute("download")) return null;
  if (anchor.target && anchor.target !== "_self") return null;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return null;
  if (url.pathname === window.location.pathname || isFileOrWordpressPath.test(url.pathname)) return null;
  return url.pathname;
}

/** Skeleton for the page being navigated to, once the navigation has taken longer than SHOW_AFTER_MS. */
export function usePendingSkeleton(): SkeletonKind | null {
  const pathname = usePathname();
  const pending = useSyncExternalStore(subscribePendingNavigation, getPendingNavigation, () => null);
  const [shownFor, setShownFor] = useState<PendingNavigation | null>(null);

  useEffect(() => {
    setPendingNavigation(null);
  }, [pathname]);

  useEffect(() => {
    if (!pending) return;
    const show = window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setShownFor(pending);
    }, SHOW_AFTER_MS);
    const giveUp = window.setTimeout(() => setPendingNavigation(null), GIVE_UP_AFTER_MS);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(giveUp);
    };
  }, [pending]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const path = pendingPathForClick(event);
      if (path) setPendingNavigation(path);
    };
    // Back/forward cache restores the page as it was left, skeleton included.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) setPendingNavigation(null);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return pending && shownFor === pending ? skeletonKind(pending.path) : null;
}

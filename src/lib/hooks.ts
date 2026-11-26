import { useCallback, useEffect, useSyncExternalStore, type MouseEvent } from "react";
import { useLocation } from "react-router-dom";

/** Smooth-scroll to the element named by the URL hash once the page content is ready. */
export function useHashScroll(ready = true) {
  const { hash } = useLocation();

  useEffect(() => {
    if (!ready || !hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    const frame = requestAnimationFrame(() =>
      el.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [hash, ready]);
}

/** Handles in-page links: if we're already on `path`, scroll instead of navigating. */
export function useSectionNav(onNavigate?: () => void) {
  const { pathname } = useLocation();

  return useCallback(
    (e: MouseEvent, path: string, id?: string) => {
      onNavigate?.();
      if (pathname !== path) return; // let <Link> navigate; the target page reads the hash
      e.preventDefault();
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [pathname, onNavigate],
  );
}

let scrollLocks = 0;

/** Locks page scrolling while `active` (menu overlay, project viewer). Nest-safe. */
export function useLockScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    scrollLocks++;
    document.documentElement.classList.add("lock-scroll");
    return () => {
      scrollLocks--;
      if (scrollLocks === 0) document.documentElement.classList.remove("lock-scroll");
    };
  }, [active]);
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(REDUCED_MOTION);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");

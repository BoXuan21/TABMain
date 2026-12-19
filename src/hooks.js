import { useCallback, useEffect, useState } from "react";

/** Minimal client-side router: "/" and "/impressum". No dependency needed. */
export function useRoute() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href);
    if (url.pathname !== window.location.pathname) {
      window.history.pushState({}, "", url.pathname + url.hash);
      setPath(url.pathname);
      // wait for the new page to render, then jump to the hash or top
      requestAnimationFrame(() => {
        const target = url.hash && document.querySelector(url.hash);
        target ? target.scrollIntoView() : window.scrollTo(0, 0);
      });
    } else if (url.hash) {
      document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState({}, "", url.hash);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return { path, navigate };
}

/** Fades in every .reveal element as it scrolls into view. Re-runs per page. */
export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids, enabled]);
  return enabled ? active : null;
}

/** True once the page is scrolled past a small threshold. */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return scrolled;
}

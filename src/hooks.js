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

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Elements that slide in when scrolled into view. Siblings get a small stagger.
const REVEAL = [
  ".head", ".values__list > li", ".events > li", ".events__empty", ".intro figure", ".rows > div", ".rows--list > li", ".price", ".callout",
  ".steps > li", ".tags > li", ".ticket", ".features > li", ".portal__foot", ".member-price", ".benefits > li",
  ".split figure", ".form", ".show", ".booking > div", ".video", ".insta > *", ".insta__more > *",
  ".team-group", ".member", ".home .wrap > *", ".legal .wrap > *",
].join(",");

/** Adds .rv to content blocks and fades them in as they reach the viewport. Re-runs per page.
 *  Uses a rAF-throttled scroll check instead of IntersectionObserver so that blocks you scroll past
 *  quickly are revealed too (anything above the fold is shown at once). */
export function useReveal(key) {
  useEffect(() => {
    if (reduceMotion()) return;
    let pending = [...document.querySelectorAll(REVEAL)];
    pending.forEach((el) => {
      const i = [...el.parentElement.children].filter((c) => c.matches(REVEAL)).indexOf(el);
      el.style.setProperty("--i", Math.min(i, 5));
      el.classList.add("rv");
    });
    let raf = 0;
    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.95;
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top > limit) return true; // still below the fold
        if (r.bottom < 0) el.classList.add("rv-skip"); // scrolled past: show without animating
        el.classList.add("in");
        return false;
      });
      if (!pending.length) window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    check();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);
}

/** Counts a number up from 0 when it scrolls into view. */
export function useCountUp(ref, to, duration = 700) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion() || !("IntersectionObserver" in window)) return;
    el.textContent = "0";
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = String(to); };
  }, [ref, to, duration]);
}

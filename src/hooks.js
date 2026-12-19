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

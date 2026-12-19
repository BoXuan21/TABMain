import { useEffect, useRef, useState } from "react";
import Link, { useRouter } from "./Link.jsx";
import { NAV, CONTACT } from "../data.js";
import { useActiveSection, useScrolled } from "../hooks.js";

const IDS = NAV.map((n) => n.id);

export default function Nav() {
  const { path } = useRouter();
  const isHome = path === "/";
  const scrolled = useScrolled();
  const active = useActiveSection(IDS, isHome);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [path]);

  const cls = ["nav", scrolled || !isHome ? "is-scrolled" : "", open ? "is-open" : ""].join(" ").trim();
  const href = (id) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className={cls} id="top">
      <div className="nav__inner wrap">
        <Link className="brand" href="/" aria-label="Team Alpha Bar – zur Startseite">
          <img src="/assets/img/helmet.png" alt="" width="32" height="32" />
          <span className="brand__word">Team Alpha Bar</span>
        </Link>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? "Menü schließen" : "Menü öffnen"}</span>
          <span className="nav__bars" aria-hidden="true" />
        </button>
        <nav className="nav__menu" id="menu" aria-label="Hauptnavigation">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <Link
                  href={href(n.id)}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn btn--sm btn--ghost" href={CONTACT.portal} rel="noopener">Login</a>
        </nav>
      </div>
    </header>
  );
}

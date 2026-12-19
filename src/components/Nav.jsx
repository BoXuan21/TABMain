import { useEffect, useRef, useState } from "react";
import Link, { useRouter } from "./Link.jsx";
import { NAV, CONTACT } from "../data.js";
import { useActiveSection } from "../hooks.js";

const IDS = NAV.map((n) => n.id);

export default function Nav() {
  const { path } = useRouter();
  const isHome = path === "/";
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

  const href = (id) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className={`nav dark${open ? " is-open" : ""}`} id="top">
      <div className="nav__inner wrap">
        <Link className="brand" href="/" aria-label="Team Alpha Bar – Startseite">
          <img className="brand__helmet" src="/assets/img/helmet.png" alt="" width="28" height="28" />
          <img className="brand__word" src="/assets/img/wordmark.png" alt="" width="168" height="16" />
        </Link>
        <button
          ref={toggleRef}
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Schließen" : "Menü"}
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
          <a className="btn btn--line btn--sm" href={CONTACT.portal} rel="noopener">Portal-Login</a>
        </nav>
      </div>
    </header>
  );
}

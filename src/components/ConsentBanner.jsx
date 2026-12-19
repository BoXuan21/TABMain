import { useCallback, useEffect, useRef, useState } from "react";
import Link from "./Link.jsx";
import { setConsent, useConsent, useConsentOpen } from "../consent.js";

/** Asks once whether Instagram posts may load (after the intro); reopened via "Datenschutz-Einstellungen". */
export default function ConsentBanner() {
  const consent = useConsent();
  const [afterIntro, setAfterIntro] = useState(false);
  const [reopened, setReopened] = useState(false);
  const first = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let t;
    const start = () => { t = setTimeout(() => setAfterIntro(true), 600); };
    if (!root.classList.contains("is-intro")) start();
    else {
      const mo = new MutationObserver(() => {
        if (!root.classList.contains("is-intro")) { mo.disconnect(); start(); }
      });
      mo.observe(root, { attributes: true, attributeFilter: ["class"] });
      return () => { mo.disconnect(); clearTimeout(t); };
    }
    return () => clearTimeout(t);
  }, []);

  useConsentOpen(useCallback(() => setReopened(true), []));
  const open = reopened || (afterIntro && consent === null);

  // opened on purpose: move focus into the banner
  useEffect(() => { if (reopened) first.current?.focus(); }, [reopened]);

  const choose = (instagram) => {
    setConsent(instagram);
    setReopened(false);
  };

  return (
    <aside
      className={`consent dark${open ? " is-shown" : ""}`}
      aria-label="Datenschutz-Einstellungen"
      aria-hidden={!open}
      inert={open ? undefined : ""}
    >
      <span className="label">Datenschutz</span>
      <p>
        Wir zeigen Beiträge von unserem Instagram-Kanal. Dafür lädt dein Browser Inhalte von Instagram (Meta), dabei
        werden u.&nbsp;a. deine IP-Adresse übertragen und Cookies von Meta gesetzt.{" "}
        <Link href="/datenschutz" onClick={() => setReopened(false)}>Mehr dazu</Link>
      </p>
      {consent && <p className="consent__now">Aktuell: Instagram {consent.instagram ? "erlaubt" : "abgelehnt"}.</p>}
      <div className="consent__actions">
        <button ref={first} className="btn btn--sm" type="button" onClick={() => choose(true)}>Instagram erlauben</button>
        <button className="btn btn--sm btn--line" type="button" onClick={() => choose(false)}>Ablehnen</button>
      </div>
    </aside>
  );
}

import { useEffect, useState } from "react";
import Link from "./Link.jsx";
import { longDate, toDate, upcomingEvents } from "../eventList.js";
import { useConsent } from "../consent.js";

const KEY = "tab-event-seen";
const SOON_DAYS = 45; // only announce events in the near future

/** Small card for the next event; shows once per event (after the intro), until closed. */
export default function EventToast() {
  const [event, setEvent] = useState(null);
  const [shown, setShown] = useState(false);
  // first the privacy question, then the event hint (both sit at the bottom of the screen)
  const decided = useConsent() !== null;

  useEffect(() => {
    const next = upcomingEvents()[0];
    if (!next || toDate(next.date) - Date.now() > SOON_DAYS * 864e5) return;
    try { if (localStorage.getItem(KEY) === next.id) return; } catch {}
    setEvent(next);

    // wait for the intro curtain, then a moment longer
    const root = document.documentElement;
    let t;
    const start = () => { t = setTimeout(() => setShown(true), 1400); };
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

  const close = () => {
    setShown(false);
    try { localStorage.setItem(KEY, event.id); } catch {}
  };

  // reaching the events section counts as seen: the hint goes away and doesn't cover the list
  useEffect(() => {
    const section = document.getElementById("events");
    if (!event || !section || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { close(); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(section);
    return () => io.disconnect();
  }, [event]);

  if (!event) return null;
  const visible = shown && decided;

  return (
    <aside className={`toast dark${visible ? " is-shown" : ""}`} aria-label="Nächstes Event" aria-hidden={!visible} inert={visible ? undefined : ""}>
      <span className="label">Nächstes Event</span>
      <strong className="toast__title">{event.title}</strong>
      <span className="toast__when">{longDate(event.date)}{event.time && ` · ${event.time} Uhr`}</span>
      <div className="actions">
        <Link className="btn btn--sm" href="/#events" onClick={close}>Alle Events</Link>
        <button className="toast__close" type="button" onClick={close} aria-label="Hinweis schließen">Schließen</button>
      </div>
    </aside>
  );
}

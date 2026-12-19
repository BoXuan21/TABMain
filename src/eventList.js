// Written by the portal admin page (portal-teamalphabar.com/tabiatenadmin) or by hand – see README.
import EVENTS from "./events.json";

const pad = (n) => String(n).padStart(2, "0");
const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** "2027-01-24" -> Date at local noon (no timezone surprises) */
export const toDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
};

const fmt = (iso, opts) => toDate(iso).toLocaleDateString("de-AT", opts);
export const day = (iso) => fmt(iso, { day: "numeric" });
export const month = (iso) => fmt(iso, { month: "short" }).replace(".", "");
export const longDate = (iso) => fmt(iso, { weekday: "short", day: "numeric", month: "long", year: "numeric" });

/** Entries from src/events.json without past ones, soonest first. */
export function upcomingEvents(now = new Date()) {
  const today = isoDay(now);
  return (Array.isArray(EVENTS) ? EVENTS : [])
    .filter((e) => e && e.title && /^\d{4}-\d{2}-\d{2}$/.test(e.date || ""))
    .map((e) => ({ ...e, id: e.id || `${e.date}-${e.title}` }))
    .filter((e) => (e.end || e.date) >= today)
    .sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")));
}

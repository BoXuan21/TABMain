import { useEffect, useState } from "react";

/*
 * Consent for third-party content (Instagram embeds). Nothing from Meta loads until the visitor agrees,
 * either in the banner (ConsentBanner) or with "Instagram laden" on a post. Stored in localStorage
 * ("tab-consent", no cookie); "Datenschutz-Einstellungen" in the footer opens the banner again.
 */
const KEY = "tab-consent";
const CHANGE = "tab-consent";
const OPEN = "tab-consent-open";

let memory = null; // fallback when localStorage is blocked

export function readConsent() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (v && typeof v.instagram === "boolean") return v;
  } catch {}
  return memory;
}

export function setConsent(instagram) {
  memory = { instagram, at: new Date().toISOString().slice(0, 10) };
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

export const openConsent = () => window.dispatchEvent(new Event(OPEN));

/** Current choice ({ instagram: true|false } or null = not decided yet); updates on change, also in other tabs. */
export function useConsent() {
  const [consent, set] = useState(readConsent);
  useEffect(() => {
    const update = () => set(readConsent());
    window.addEventListener(CHANGE, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(CHANGE, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return consent;
}

/** Calls back when someone asks to change the settings (footer, privacy page). */
export function useConsentOpen(callback) {
  useEffect(() => {
    window.addEventListener(OPEN, callback);
    return () => window.removeEventListener(OPEN, callback);
  }, [callback]);
}

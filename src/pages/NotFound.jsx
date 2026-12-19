import { useEffect } from "react";
import Link from "../components/Link.jsx";
import { NAV } from "../data.js";

/**
 * Unknown address. Render serves index.html for every path (SPA), so the status stays 200:
 * "noindex" keeps such addresses out of Google instead.
 */
export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <main id="main" className="legal dark notfound">
      <div className="wrap">
        <span className="label">Fehler 404</span>
        <h1>Seite nicht gefunden</h1>
        <p>
          Diese Adresse gibt es auf unserer Website nicht, oder nicht mehr. Vielleicht findest du hier, was du suchst:
        </p>
        <ul className="notfound__links" role="list">
          {NAV.map((n) => (
            <li key={n.id}><Link href={`/#${n.id}`}>{n.label}</Link></li>
          ))}
        </ul>
        <Link className="btn" href="/">Zur Startseite</Link>
      </div>
    </main>
  );
}

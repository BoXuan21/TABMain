import Img from "../components/Img.jsx";
import Link from "../components/Link.jsx";
import Marquee from "../components/Marquee.jsx";
import { PATHS } from "../data.js";

export default function Hero() {
  return (
    <>
      <section className="hero dark" aria-labelledby="hero-title">
        <Img
          className="hero__img"
          name="family"
          eager
          alt="Gruppenfoto der Team-Alpha-Bar-Familie im Calisthenics-Gym."
        />
        <div className="hero__inner wrap">
          {/* "Text single line" wordmark from the brand kit */}
          <img className="hero__word" src="/assets/img/wordmark-thin.png" alt="Team Alpha Bar" width="2800" height="263" />
          <div className="hero__row">
            <div>
              <h1 id="hero-title">Calisthenics-Verein in Wien</h1>
              <p>Training mit dem eigenen Körpergewicht, vom ersten Klimmzug bis zur Planche. Kurse, ein eigenes Gym und Shows. One big family.</p>
            </div>
            <div className="actions">
              <Link className="btn" href="#mitglied">Probetraining</Link>
              <Link className="btn btn--line" href="#shows">Show buchen</Link>
            </div>
          </div>
        </div>
      </section>

      <nav className="paths light" aria-label="Direkt zu">
        <ul className="wrap" role="list">
          {PATHS.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <strong>{p.title} <span aria-hidden="true">→</span></strong>
                <small>{p.text}</small>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Marquee />
    </>
  );
}

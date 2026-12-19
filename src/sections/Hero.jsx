import Img from "../components/Img.jsx";
import Link from "../components/Link.jsx";
import { PATHS } from "../data.js";

export default function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Img
          className="hero__img"
          name="hero"
          eager
          alt="Zwei Athleten von Team Alpha Bar zeigen bei einer Bühnenshow eine akrobatische Hebefigur vor Publikum."
        />
        <div className="hero__content wrap">
          <p className="eyebrow">Calisthenics-Verein · Wien</p>
          <h1 id="hero-title">
            Dein Körper.<br />Dein Gym.<br /><span className="accent">One big family.</span>
          </h1>
          <p className="lead">
            Wir trainieren gemeinsam – vom ersten Klimmzug bis zur Planche. Kurse für alle Level, Training im
            eigenen Calisthenics-Gym und Shows, die man nicht vergisst.
          </p>
          <div className="actions">
            <Link className="btn" href="#mitglied">Probetraining anfragen</Link>
            <Link className="btn btn--ghost" href="#shows">Show buchen</Link>
          </div>
        </div>
      </section>

      <section className="paths wrap" aria-labelledby="paths-title">
        <h2 id="paths-title" className="sr-only">Was möchtest du tun?</h2>
        {PATHS.map((p, i) => (
          <Link className="path" href={p.href} key={p.href}>
            <span className="path__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="path__title">{p.title}</span>
            <span className="path__text">{p.text}</span>
            <span className="path__arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
    </>
  );
}

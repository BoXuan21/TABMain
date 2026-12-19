import Link from "../components/Link.jsx";

export default function HomeCta() {
  return (
    <section className="home" aria-labelledby="home-title">
      <img
        src="/assets/img/gym-lg.webp"
        alt="Das Team-Alpha-Bar-Gym mit Stangen, Ringen und Parallettes."
        loading="lazy"
        width="1800"
        height="710"
      />
      <div className="home__content wrap reveal">
        <h2 id="home-title">Komm nach Hause.</h2>
        <p>In unserem Calisthenics-Gym in Wien haben schon Weltklasse-Athlet*innen trainiert. Jetzt bist du dran.</p>
        <Link className="btn" href="#mitglied">Probetraining anfragen</Link>
      </div>
    </section>
  );
}

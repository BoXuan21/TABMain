import Link from "../components/Link.jsx";

export default function HomeCta() {
  return (
    <section className="home dark" aria-labelledby="home-title">
      <img src="/assets/img/gym-lg.webp" alt="Das Team-Alpha-Bar-Gym mit Stangen, Ringen und Parallettes." loading="lazy" width="1800" height="710" />
      <div className="wrap">
        <h2 id="home-title">Komm nach Hause.</h2>
        <p>In unserem Gym in Wien haben schon Weltklasse-Athleten trainiert. Komm zum Probetraining und schau es dir an.</p>
        <Link className="btn" href="#mitglied">Probetraining anfragen</Link>
      </div>
    </section>
  );
}

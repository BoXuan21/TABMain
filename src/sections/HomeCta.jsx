import Link from "../components/Link.jsx";

export default function HomeCta() {
  return (
    <section className="home dark" aria-labelledby="home-title">
      <img src="/assets/img/gym-lg.webp" alt="Das Team-Alpha-Bar-Gym mit Stangen, Ringen und Parallettes." loading="lazy" width="1800" height="710" />
      <div className="wrap">
        <h2 id="home-title">Komm nach Hause.</h2>
        <p>Komm zum Probetraining, lern das Team kennen und trainier mit uns.</p>
        <Link className="btn" href="#mitglied">Probetraining anfragen</Link>
      </div>
    </section>
  );
}

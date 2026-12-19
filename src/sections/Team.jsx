import { BOARD, STRATEGY_TEAM } from "../data.js";

function Members({ people, lead }) {
  return (
    <ul className={`team${lead ? " team--lead" : ""}`} role="list">
      {people.map((m) => (
        <li className="member reveal" key={m.name}>
          <img src={`/assets/img/team/${m.img}.webp`} alt="" loading="lazy" width="480" height="480" />
          <strong>{m.name}</strong>
          <span>{m.role}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Team() {
  return (
    <section className="section" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <header className="section__head reveal">
          <p className="eyebrow">Wer ist TAB?</p>
          <h2 id="team-title">Deine Calisthenics-Family.</h2>
          <p className="lead">
            Gegründet von Floh und David, die den Calisthenics- und Street-Workout-Lifestyle ins Team gebracht haben.
            Unser Motto: <strong>Together.</strong> Gemeinsam wachsen, gemeinsam erleben, gemeinsam durch Höhen und
            Tiefen.
          </p>
        </header>

        <h3 className="group-title">Vorstand</h3>
        <Members people={BOARD} lead />

        <h3 className="group-title">Strategieteam</h3>
        <p className="group-text">Deine Ansprechpartner*innen für Community und Training.</p>
        <Members people={STRATEGY_TEAM} />
      </div>
    </section>
  );
}

import { BOARD, STRATEGY_TEAM } from "../data.js";

function Members({ people }) {
  return (
    <ul className="team" role="list">
      {people.map((m) => (
        <li className="member" key={m.name}>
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
    <section className="section light" id="team" aria-labelledby="team-title">
      <div className="wrap">
        <header className="head">
          <h2 id="team-title">Team</h2>
          <p>
            Gegründet von Floh und David, die den Calisthenics- und Street-Workout-Lifestyle ins Team gebracht
            haben. Unser Motto: Together. Gemeinsam wachsen, gemeinsam erleben, gemeinsam durch Höhen und Tiefen.
          </p>
        </header>

        <div className="team-group">
          <h3>Vorstand</h3>
        </div>
        <Members people={BOARD} />

        <div className="team-group">
          <h3>Strategieteam</h3>
          <p>Ansprechpartner für Community und Training</p>
        </div>
        <Members people={STRATEGY_TEAM} />
      </div>
    </section>
  );
}

const WORDS = ["One big family", "Calisthenics", "Wien", "Basic Kurs", "Open Gym", "Shows", "Together"];

/** Endless ticker band. The list is rendered twice so the loop is seamless. */
export default function Marquee() {
  const row = (hidden) => (
    <ul className="marquee__row" role="list" aria-hidden={hidden || undefined}>
      {WORDS.map((w) => (
        <li key={w}>
          {w}
          <img src="/assets/img/helmet.png" alt="" width="22" height="22" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee dark" aria-label={WORDS.join(", ")}>
      <div className="marquee__track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

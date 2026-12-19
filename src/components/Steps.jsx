export default function Steps({ items, row = false, label }) {
  return (
    <ol className={`steps${row ? " steps--row" : ""}`} aria-label={label}>
      {items.map((s) => (
        <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>
      ))}
    </ol>
  );
}

/** Banda de palabras que se desliza lentamente, separadas por un rombo dorado. */
export function Marquee({ words }: { words: string[] }) {
  const row = (
    <span className="marquee-row">
      {words.map((w, i) => (
        <span key={i} className="marquee-item">
          {w}
          <i aria-hidden="true" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee" aria-label={words.join(', ')}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}

export function ProcessItem({ index, title, text, cardIndex }) {
  return (
    <article className="process-card" style={{ "--card-index": cardIndex }}>
      <div className="process-card-top">
        <span className="process-index">{index}</span>
        <span className="process-track" aria-hidden="true" />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

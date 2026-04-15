export function ReviewCard({ author, role, text, cardIndex }) {
  return (
    <article className="review-card" style={{ "--card-index": cardIndex }}>
      <div className="review-rating" aria-hidden="true">
        {"\u2605".repeat(5)}
      </div>

      <blockquote className="review-quote">
        <p className="review-text">"{text}"</p>
      </blockquote>
      <div className="review-meta">
        <strong>{author}</strong>
        <span>{role}</span>
      </div>
    </article>
  );
}

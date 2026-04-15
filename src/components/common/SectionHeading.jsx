export function SectionHeading({ kicker, title, description, id }) {
  return (
    <div className="section-heading reveal-heading">
      <div className="section-heading-top">
        <p className="section-kicker section-heading-kicker">{kicker}</p>
        <span className="section-divider" aria-hidden="true" />
      </div>

      <div className="section-heading-body">
        <h2 className="section-heading-title" id={id}>
          {title}
        </h2>
        <p className="section-heading-description">{description}</p>
      </div>
    </div>
  );
}

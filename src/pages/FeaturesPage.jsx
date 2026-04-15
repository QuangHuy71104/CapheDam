import { SectionHeading } from "../components/common/SectionHeading.jsx";

export function FeaturesPage({ content }) {
  const { features } = content;

  return (
    <section className="section container fade-in features-section" aria-labelledby="features-title">
      <div className="section-stage">
        <SectionHeading
          kicker={features.sectionKicker}
          title={features.title}
          description={features.description}
          id="features-title"
        />

        <div className="features-shaker reveal-decor" aria-hidden="true" style={{ "--card-index": 1 }}>
          <div className="features-shaker-container">
            <div className="features-shaker-cap" />
            <div className="features-shaker-strainer" />
            <div className="features-shaker-tin" />
            <div className="features-shaker-shadow" />
          </div>
        </div>

        <div className="feature-grid">
          {features.items.map((feature, index) => (
            <article
              className="feature-card"
              key={feature.title}
              style={{ "--card-index": index + 1 }}
            >
              <span className="feature-index">{`0${index + 1}`}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

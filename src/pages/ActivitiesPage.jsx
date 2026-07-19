import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import "../styles/pages/activities.css";

export function ActivitiesPage({ content }) {
  const { activities } = content;

  return (
    <section className="section container fade-in activities-section" aria-labelledby="activities-title">
      <div className="section-stage section-stage-large activities-stage">
        <SectionHeading
          kicker={activities.sectionKicker}
          title={activities.title}
          description={activities.description}
          id="activities-title"
        />

        <section className="activities-overview reveal-panel" style={{ "--card-index": 1 }}>
          <div className="activities-overview-copy reveal-flow">
            <p className="meta-label">{activities.overviewLabel}</p>
            <h3>{activities.overviewTitle}</h3>
            <p>{activities.overviewText}</p>
          </div>

          <div className="activities-overview-stats">
            {activities.highlights.map((item, index) => (
              <article
                className="activities-highlight reveal-card"
                key={`${item.value}-${item.label}`}
                style={{ "--card-index": index + 1 }}
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </section>

        <ScrollHint />
        <div className="activities-grid" aria-label={activities.title} tabIndex="0">
          {activities.categories.map((category, index) => (
            <article
              className="activity-card reveal-card"
              data-tone={category.tone ?? "default"}
              key={category.title}
              style={{ "--card-index": index + 1 }}
            >
              <div className="activity-card-top">
                <span className="activity-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="activity-pill">{category.label}</span>
              </div>

              <h3>{category.title}</h3>
              <p>{category.description}</p>

              <div className="activity-meta">
                <span>{activities.cadenceLabel}</span>
                <strong>{category.cadence}</strong>
              </div>

              <ul className="activity-list">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="page-note activities-note">
          <h3>{activities.noteTitle}</h3>
          <ul className="page-note-list">
            {activities.noteItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

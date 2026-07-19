import { NonLaLamp } from "../components/common/NonLaLamp.jsx";
import { BranchContactActions } from "../components/common/BranchContactActions.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import "../styles/pages/careers.css";

export function CareersPage({ content, onGoToContact, onGoToProcess, storeStatus }) {
  const { careers } = content;
  const isStoreOpen = storeStatus?.isOpen ?? true;

  return (
    <section className="section container fade-in careers-section" aria-labelledby="careers-title">
      <div
        className="reviews-lamp-rail reveal-decor"
        aria-hidden="true"
        data-open={isStoreOpen ? "true" : "false"}
        style={{ "--card-index": 1 }}
      >
        <span className="reviews-lamp-support reviews-lamp-support-left" />
        <span className="reviews-lamp-support reviews-lamp-support-right" />
        <span className="reviews-lamp-beam" />
        <NonLaLamp className="reviews-lamp reviews-lamp-left" isOpen={isStoreOpen} />
        <NonLaLamp className="reviews-lamp reviews-lamp-center" isOpen={isStoreOpen} />
        <NonLaLamp className="reviews-lamp reviews-lamp-right" isOpen={isStoreOpen} />
      </div>

      <div className="section-stage section-stage-large careers-stage">
        <div className="careers-overview">
          <SectionHeading
            kicker={careers.sectionKicker}
            title={careers.title}
            description={careers.description}
            id="careers-title"
          />

          <aside className="careers-spotlight reveal-panel" style={{ "--card-index": 1 }}>
            <div className="careers-spotlight-copy reveal-flow">
              <p className="meta-label">{careers.spotlightLabel}</p>
              <strong>{careers.spotlightValue}</strong>
              <p>{careers.spotlightText}</p>
            </div>

            <div className="hero-actions careers-actions">
              <button type="button" className="btn btn-primary" onClick={onGoToContact}>
                {careers.contactAction}
              </button>
              <button type="button" className="btn btn-secondary" onClick={onGoToProcess}>
                {careers.processAction}
              </button>
            </div>
          </aside>
        </div>

        <ScrollHint />
        <div className="career-grid" aria-label={careers.title} tabIndex="0">
          {careers.positions.map((position, index) => (
            <article
              className="career-card reveal-card"
              key={position.title}
              style={{ "--card-index": index + 1 }}
            >
              <div className="career-card-top">
                <span className="career-index">{`0${index + 1}`}</span>
                <span className="career-type">{position.type}</span>
              </div>

              <h3>{position.title}</h3>
              <p>{position.text}</p>

              <ul className="career-list">
                {position.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {Array.isArray(careers.hiringBranches) && careers.hiringBranches.length > 0 ? (
          <section
            className="hiring-branches reveal-panel"
            aria-labelledby="hiring-branches-title"
            style={{ "--card-index": 1 }}
          >
            <div className="hiring-branches-head reveal-flow">
              <p className="meta-label">{careers.hiringBranchesLabel}</p>
              <h3 id="hiring-branches-title">{careers.hiringBranchesTitle}</h3>
              <p>{careers.hiringBranchesDescription}</p>
            </div>

            <ScrollHint />
            <ul className="hiring-branches-list" aria-label={careers.hiringBranchesTitle} tabIndex="0">
              {careers.hiringBranches.map((branch, index) => {
                return (
                  <li
                    key={`${branch.name}-${branch.area}`}
                    className="hiring-branch-item reveal-card"
                    style={{ "--card-index": index + 1 }}
                  >
                    <h4>{branch.name}</h4>
                    <p>{branch.area}</p>

                    {branch.contact ? (
                      <BranchContactActions
                        contactLabel={careers.hiringContactLabel}
                        contactName={branch.contact.name}
                        phone={branch.contact.phone}
                        phoneLabel={careers.hiringContactViaCall}
                        separatorLabel={careers.hiringContactOr}
                        zalo={branch.contact.phone}
                        zaloLabel={careers.hiringContactViaZalo}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <div className="page-note careers-note">
          <h3>{careers.noteTitle}</h3>
          <ul className="page-note-list">
            {careers.noteItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

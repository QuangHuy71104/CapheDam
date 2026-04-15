import { SectionHeading } from "../components/common/SectionHeading.jsx";

export function CareersPage({ content, onGoToContact, onGoToProcess }) {
  const { careers } = content;

  return (
    <section className="section container fade-in" aria-labelledby="careers-title">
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

        <div className="career-grid">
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

            <ul className="hiring-branches-list">
              {careers.hiringBranches.map((branch, index) => {
                const rawPhone = String(branch.contact?.phone ?? "");
                const dialPhone = rawPhone.replace(/[^+\d]/g, "");
                const zaloPhone = rawPhone.replace(/\D/g, "");
                const zaloHref = zaloPhone ? `https://zalo.me/${zaloPhone}` : "";

                return (
                  <li
                    key={`${branch.name}-${branch.area}`}
                    className="hiring-branch-item reveal-card"
                    style={{ "--card-index": index + 1 }}
                  >
                    <h4>{branch.name}</h4>
                    <p>{branch.area}</p>

                    {branch.contact ? (
                      <div className="hiring-branch-contact">
                        {branch.contact.name ? (
                          <p className="hiring-branch-contact-name">
                            {careers.hiringContactLabel}: <strong>{branch.contact.name}</strong>
                          </p>
                        ) : null}

                        <div className="hiring-branch-contact-actions">
                          {zaloHref ? (
                            <a
                              className="hiring-zalo-link"
                              href={zaloHref}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <span className="hiring-zalo-icon" aria-hidden="true">
                                <svg viewBox="0 0 24 24" focusable="false">
                                  <circle cx="12" cy="12" r="11" />
                                  <path d="M7.2 7.5h9.6l-8.1 9h8.1" />
                                </svg>
                              </span>
                              <span>
                                {careers.hiringContactViaZalo}
                                {branch.contact.phone ? ` ${branch.contact.phone}` : ""}
                              </span>
                            </a>
                          ) : null}

                          {zaloHref && dialPhone ? (
                            <p className="hiring-branch-contact-or">{careers.hiringContactOr}</p>
                          ) : null}

                          {dialPhone ? (
                            <a className="hiring-call-link" href={`tel:${dialPhone}`}>
                              <span>{careers.hiringContactViaCall}</span>
                              <strong className="hiring-branch-phone">{branch.contact.phone}</strong>
                            </a>
                          ) : null}
                        </div>
                      </div>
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

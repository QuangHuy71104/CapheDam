import { ProcessItem } from "../components/common/ProcessItem.jsx";
import { ReviewCard } from "../components/common/ReviewCard.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import "../styles/pages/features.css";
import "../styles/pages/intro.css";
import "../styles/pages/process.css";
import "../styles/pages/reviews.css";

export function IntroPage({
  content,
  heroImage,
  heroImageSrcSet,
  onGoToMenu,
  onGoToStore,
  showFloatingDecor = true,
  storeStatus,
}) {
  const { intro, stats, about, process, reviews, service, faq, header } = content;
  const floatingDecorItems = [
    {
      id: "bean-top-left-xl",
      slot: "slot-one",
      type: "bean",
      variant: "variant-one",
      form: "bean-size-xl bean-form-round",
    },
    { id: "shaker-top-right", slot: "slot-two", type: "shaker", variant: "variant-two" },
    {
      id: "bean-upper-left-sm",
      slot: "slot-three",
      type: "bean",
      variant: "variant-three",
      form: "bean-size-sm bean-form-long",
    },
    {
      id: "bean-upper-right-lg",
      slot: "slot-four",
      type: "bean",
      variant: "variant-four",
      form: "bean-size-lg bean-form-twist",
    },
    { id: "shaker-upper-mid", slot: "slot-five", type: "shaker", variant: "variant-five" },
    {
      id: "bean-mid-left-md",
      slot: "slot-six",
      type: "bean",
      variant: "variant-six",
      form: "bean-size-md bean-form-split",
    },
    {
      id: "bean-mid-left-xs",
      slot: "slot-seven",
      type: "bean",
      variant: "variant-seven",
      form: "bean-size-xs bean-form-curved",
    },
    {
      id: "bean-mid-right-lg",
      slot: "slot-eight",
      type: "bean",
      variant: "variant-eight",
      form: "bean-size-lg bean-form-flat",
    },
    { id: "shaker-lower-mid", slot: "slot-nine", type: "shaker", variant: "variant-nine" },
    {
      id: "bean-lower-right-md",
      slot: "slot-ten",
      type: "bean",
      variant: "variant-ten",
      form: "bean-size-md bean-form-crescent",
    },
    {
      id: "bean-lower-left-xl",
      slot: "slot-eleven",
      type: "bean",
      variant: "variant-eleven",
      form: "bean-size-xl bean-form-long",
    },
    {
      id: "bean-lower-right-sm",
      slot: "slot-twelve",
      type: "bean",
      variant: "variant-twelve",
      form: "bean-size-sm bean-form-round",
    },
    { id: "shaker-bottom-left", slot: "slot-thirteen", type: "shaker", variant: "variant-thirteen" },
    {
      id: "bean-bottom-right-lg",
      slot: "slot-fourteen",
      type: "bean",
      variant: "variant-fourteen",
      form: "bean-size-lg bean-form-split",
    },
    {
      id: "bean-bottom-left-md",
      slot: "slot-fifteen",
      type: "bean",
      variant: "variant-fifteen",
      form: "bean-size-md bean-form-twist",
    },
    {
      id: "bean-bottom-right-xs",
      slot: "slot-sixteen",
      type: "bean",
      variant: "variant-sixteen",
      form: "bean-size-xs bean-form-curved",
    },
  ];

  return (
    <div className="intro-page-shell">
      {showFloatingDecor ? (
        <div className="intro-floating-decor" aria-hidden="true">
          {floatingDecorItems.map((item) => (
          <span
            className={`intro-float-item ${item.slot} ${item.variant} ${item.form ?? ""} ${
              item.type === "bean" ? "is-bean" : "is-shaker"
            }`}
            key={item.id}
          >
            {item.type === "shaker" ? (
              <span className="features-shaker">
                <span className="features-shaker-container">
                  <span className="features-shaker-cap" />
                  <span className="features-shaker-strainer" />
                  <span className="features-shaker-tin" />
                  <span className="features-shaker-shadow" />
                </span>
              </span>
            ) : null}
          </span>
          ))}
        </div>
      ) : null}

      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">{intro.eyebrow}</p>
          <h1 className="intro-hero-title" id="hero-title">
            {intro.title}
          </h1>
          <p className="hero-desc">{intro.description}</p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onGoToMenu}>
              {intro.primaryAction}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onGoToStore}>
              {intro.secondaryAction}
            </button>
          </div>

          <div className="hero-ledger">
            <article className="hero-ledger-band">
              <div className="hero-ledger-segment">
                <p className="meta-label">{intro.serviceModelLabel}</p>
                <strong>{intro.serviceModelTitle}</strong>
              </div>

              <div className="hero-ledger-segment hero-ledger-segment-hours">
                <p className="hero-hours-label">{header.availabilityLabel}</p>
                <div className="hero-ledger-status">
                  <strong>{header.availabilityHours}</strong>
                  {storeStatus ? (
                    <span
                      className={`status-pill hero-status-pill ${
                        storeStatus.isOpen ? "is-open" : "is-closed"
                      }`}
                      role="status"
                      aria-live="polite"
                    >
                      {storeStatus.label}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          </div>

          <ScrollHint />
          <div className="hero-trust-track" aria-label={content.navLabels.intro} tabIndex="0">
            {intro.trustList.map((item, index) => (
              <article
                className="hero-trust-item"
                key={item}
                style={{ "--card-index": index + 1 }}
              >
                <span className="hero-trust-index">{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>

          <div className="hero-stats-rail">
            {stats.map((stat, index) => (
              <article
                className="stat-rail-item"
                key={`${stat.value}-${stat.label}`}
                style={{ "--card-index": index + 1 }}
              >
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <span className="hero-orbit hero-orbit-two" aria-hidden="true" />

          <div className="hero-card">
            <div className="hero-card-top">
              <span className="badge">{intro.badge}</span>
              <div className="hero-card-timing">
                {storeStatus ? (
                  <span
                    className={`status-pill hero-status-pill ${
                      storeStatus.isOpen ? "is-open" : "is-closed"
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {storeStatus.label}
                  </span>
                ) : null}
                <span className="hero-card-chip">{header.availabilityHours}</span>
              </div>
            </div>

            <div className="hero-card-media">
              <img
                src={heroImage}
                srcSet={heroImageSrcSet}
                sizes="(max-width: 900px) calc(100vw - 56px), 480px"
                alt={intro.imageAlt}
                width="768"
                height="768"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="hero-card-footer">
              <div>
                <p className="meta-label">{about.panelKicker}</p>
                <h2>{about.panelTitle}</h2>
              </div>

              <div className="hero-mini-stat">
                <span>{intro.miniStatValue}</span>
                <p>{intro.miniStatLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section container fade-in" aria-labelledby="about-title">
        <div className="section-stage about-stage">
          <div className="about-grid">
            <div className="about-copy reveal-flow">
              <p className="section-kicker">{about.sectionKicker}</p>
              <h2 id="about-title">{about.title}</h2>
              <p>{about.description}</p>

              <div className="about-list">
                {about.pillars.map((item, index) => (
                  <div
                    className="about-item reveal-card"
                    key={item.title}
                    style={{ "--card-index": index + 1 }}
                  >
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <span>{item.metric}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="about-panel reveal-panel" style={{ "--card-index": 1 }}>
              <p className="section-kicker">{about.panelKicker}</p>
              <h3>{about.panelTitle}</h3>
              <p className="about-panel-text">{about.panelText}</p>

              <div className="detail-list">
                {about.experiencePoints.map((point, index) => (
                  <div
                    className="detail-row reveal-card"
                    key={point.title}
                    style={{ "--card-index": index + 1 }}
                  >
                    <span className="detail-count">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="detail-copy">
                      <strong>{point.title}</strong>
                      <span>{point.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="intro-process"
        className="section container fade-in process-section"
        aria-labelledby="process-title"
      >
        <div className="section-stage">
          <div className="process-intro-row">
            <SectionHeading
              kicker={process.sectionKicker}
              title={process.title}
              description={process.description}
              id="process-title"
            />

            <div className="process-apron reveal-decor" aria-hidden="true" style={{ "--card-index": 1 }}>
              <div className="apron-wrap">
                <div className="hanger" />

                <div className="apron">
                  <div className="strap-inner-loop" />
                  <div className="button button-left" />
                  <div className="button button-right" />
                  <div className="body" />
                  <div className="pocket" />
                  <div className="label" />
                </div>
              </div>
            </div>
          </div>

          <ScrollHint />
          <div className="process-grid" aria-label={process.title} tabIndex="0">
            {process.items.map((item, index) => (
              <ProcessItem
                key={item.title}
                index={`0${index + 1}`}
                title={item.title}
                text={item.text}
                cardIndex={index + 1}
              />
            ))}
          </div>

          <div className="page-note">
            <h3>{process.noteTitle}</h3>
            <ul className="page-note-list">
              {process.noteItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="intro-reviews"
        className="section container fade-in reviews-section"
        aria-labelledby="reviews-title"
      >
        <div className="section-stage reviews-stage">
          <SectionHeading
            kicker={reviews.sectionKicker}
            title={reviews.title}
            description={reviews.description}
            id="reviews-title"
          />

          <div className="page-note">
            <h3>{reviews.noteTitle}</h3>
            <ul className="page-note-list">
              {reviews.noteItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <ScrollHint />
          <div className="review-grid" aria-label={reviews.title} tabIndex="0">
            {reviews.items.map((testimonial, index) => (
              <ReviewCard
                key={`${testimonial.author}-${testimonial.role}`}
                cardIndex={index + 1}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section container fade-in" aria-labelledby="service-title">
        <div className="section-stage intro-service-stage">
          <SectionHeading
            kicker={service.sectionKicker}
            title={service.title}
            description={service.description}
            id="service-title"
          />

          <ScrollHint />
          <div className="service-track" aria-label={service.title} tabIndex="0">
            {service.items.map((item, index) => (
              <article
                className="service-step"
                key={item.title}
                style={{ "--card-index": index + 1 }}
              >
                <span className="service-step-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="service-step-body">
                  <span className="service-eyebrow">{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container fade-in" aria-labelledby="faq-title">
        <div className="section-stage intro-faq-stage">
          <SectionHeading
            kicker={faq.sectionKicker}
            title={faq.title}
            description={faq.description}
            id="faq-title"
          />

          <div className="faq-list">
            {faq.items.map((item, index) => (
              <details
                className="faq-item intro-faq-item"
                key={item.question}
                style={{ "--card-index": index + 1 }}
              >
                <summary>{item.question}</summary>
                <p className="faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

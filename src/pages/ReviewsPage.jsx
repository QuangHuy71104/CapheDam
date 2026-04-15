import { NonLaLamp } from "../components/common/NonLaLamp.jsx";
import { ReviewCard } from "../components/common/ReviewCard.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";

export function ReviewsPage({ content, storeStatus }) {
  const { reviews } = content;
  const isStoreOpen = storeStatus?.isOpen ?? true;

  return (
    <section className="section container fade-in reviews-section" aria-labelledby="reviews-title">
      <div className="section-stage reviews-stage">
        <SectionHeading
          kicker={reviews.sectionKicker}
          title={reviews.title}
          description={reviews.description}
          id="reviews-title"
        />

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

        <div className="page-note">
          <h3>{reviews.noteTitle}</h3>
          <ul className="page-note-list">
            {reviews.noteItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="review-grid">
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
  );
}

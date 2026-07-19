import { ReviewCard } from "../components/common/ReviewCard.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";

export function ReviewsPage({ content }) {
  const { reviews } = content;

  return (
    <section className="section container fade-in reviews-section" aria-labelledby="reviews-title">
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
  );
}

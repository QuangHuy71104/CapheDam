import { ProcessItem } from "../components/common/ProcessItem.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";

export function ProcessPage({ content }) {
  const { process } = content;

  return (
    <section className="section container fade-in process-section" aria-labelledby="process-title">
      <div className="section-stage">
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
  );
}

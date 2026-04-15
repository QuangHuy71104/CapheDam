import { FloatingPosMockup } from "../components/common/FloatingPosMockup.jsx";
import { MenuItem } from "../components/common/MenuItem.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";

export function MenuPage({ content, storeStatus }) {
  const { menu } = content;

  return (
    <section className="section container fade-in" aria-labelledby="menu-title">
      <div className="section-stage menu-stage">
        <SectionHeading
          kicker={menu.sectionKicker}
          title={menu.title}
          description={menu.description}
          id="menu-title"
        />

        <div
          className="menu-floating-showcase reveal-decor"
          aria-hidden="true"
          style={{ "--card-index": 1 }}
        >
          <FloatingPosMockup isOpen={storeStatus?.isOpen ?? true} />
        </div>

        <div className="page-note menu-guidance">
          <h3>{menu.optionTitle}</h3>
          <ul className="page-note-list">
            {menu.options.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="menu-grid">
          {menu.items.map((item, index) => (
            <MenuItem
              key={item.name}
              cardIndex={index + 1}
              placeholderLabel={menu.visualSlotLabel}
              placeholderHint={menu.visualSlotHint}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

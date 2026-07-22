import { useDeferredValue, useState } from "react";
import { CafeDisplayShelves } from "../components/common/CafeDisplayShelves.jsx";
import { FloatingPosMockup } from "../components/common/FloatingPosMockup.jsx";
import { MenuItem } from "../components/common/MenuItem.jsx";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import { getAssetUrl } from "../config/assets.js";
import { getRouteHref } from "../utils/navigation.js";
import "../styles/pages/menu.css";

const ALL_TAGS = "__all__";

function normalizeMenuText(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function MenuPage({ content, onGoToStore, storeStatus }) {
  const { menu } = content;
  const deliveryNotice = menu.deliveryNotice;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState(ALL_TAGS);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const itemTags = [...new Set(menu.items.map((item) => item.tag))];
  const orderedTags = menu.tagOrder ?? [];
  const tags = [
    ...orderedTags.filter((tag) => itemTags.includes(tag)),
    ...itemTags.filter((tag) => !orderedTags.includes(tag)),
  ];
  const currentTag = tags.includes(activeTag) ? activeTag : ALL_TAGS;
  const searchTerm = normalizeMenuText(deferredSearchQuery);
  const hasFilters = currentTag !== ALL_TAGS || searchQuery.trim().length > 0;
  const filteredItems = menu.items.filter((item) => {
    if (currentTag !== ALL_TAGS && item.tag !== currentTag) {
      return false;
    }

    if (!searchTerm) {
      return true;
    }

    const haystack = normalizeMenuText(
      [item.name, item.tag, item.desc, item.note, item.price].filter(Boolean).join(" "),
    );

    return haystack.includes(searchTerm);
  });
  const groupedItems = tags
    .map((tag) => ({
      tag,
      items: filteredItems.filter((item) => item.tag === tag),
    }))
    .filter((group) => group.items.length > 0);
  const resultsSummary = `${menu.resultsPrefix} ${filteredItems.length}/${menu.items.length} ${menu.resultsSuffix}`;

  function resetFilters() {
    setSearchQuery("");
    setActiveTag(ALL_TAGS);
  }

  function handleStoreLinkClick(event) {
    if (
      !onGoToStore ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onGoToStore();
  }

  return (
    <section className="section container fade-in menu-section" aria-labelledby="menu-title">
      <CafeDisplayShelves className="menu-display-shelves reveal-decor" />

      <div className="section-stage menu-stage">
        <SectionHeading
          kicker={menu.sectionKicker}
          title={menu.title}
          description={menu.description}
          id="menu-title"
        />

        {menu.legendaryGreeting ? (
          <aside className="menu-legendary-greeting">
            <p className="menu-legendary-line">
              <span>{menu.legendaryGreeting.lead}</span>
              <strong>{menu.legendaryGreeting.highlight}</strong>
              <span className="menu-legendary-signature">
                {menu.legendaryGreeting.signature}
              </span>
            </p>
          </aside>
        ) : null}

        <div className="menu-guidance-row">
          <div className="page-note menu-guidance">
            <h3>{menu.optionTitle}</h3>
            <ul className="page-note-list">
              {menu.options.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            className="menu-floating-showcase reveal-decor"
            aria-hidden="true"
            style={{ "--card-index": 1 }}
          >
            <FloatingPosMockup isOpen={storeStatus?.isOpen ?? true} />
          </div>
        </div>

        {deliveryNotice ? (
          <aside className="menu-delivery-note" aria-label={deliveryNotice.kicker}>
            <div className="menu-delivery-copy">
              <p className="menu-delivery-kicker">{deliveryNotice.kicker}</p>
              <h3>{deliveryNotice.title}</h3>
              <p>{deliveryNotice.description}</p>
              <p>{deliveryNotice.contactHint}</p>
            </div>

            <div className="menu-delivery-actions">
              <a
                className="btn btn-secondary menu-delivery-action"
                href={getRouteHref("store")}
                onClick={handleStoreLinkClick}
              >
                {deliveryNotice.contactAction}
              </a>

              <a
                className="btn btn-primary menu-delivery-action menu-delivery-shopee"
                href={deliveryNotice.shopeeFoodHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="menu-delivery-shopee-hint">{deliveryNotice.shopeeFoodAction}</span>
                <img
                  className="menu-delivery-shopee-logo-full"
                  src={getAssetUrl("/images/optimized/shopeefood-320.webp")}
                  alt="ShopeeFood"
                  width="320"
                  height="63"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </aside>
        ) : null}

        <div className="menu-tools">
          <div className="menu-toolbar">
            <div className="menu-toolbar-copy">
              <span className="menu-toolbar-kicker">{menu.searchLabel}</span>
              <p className="menu-toolbar-summary">{resultsSummary}</p>
            </div>

            <label className="menu-search-field" htmlFor="menu-search">
              <span className="menu-search-icon" aria-hidden="true" />
              <input
                id="menu-search"
                type="search"
                aria-label={menu.searchLabel}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={menu.searchPlaceholder}
                autoComplete="off"
              />
            </label>

            <button
              type="button"
              className="menu-reset-button"
              onClick={resetFilters}
              disabled={!hasFilters}
            >
              {menu.clearFiltersLabel}
            </button>
          </div>

          <div className="menu-filter-strip">
            <span className="menu-filter-title">{menu.filterLabel}</span>
            <ScrollHint />
            <div className="menu-filter-list" aria-label={menu.filterLabel} tabIndex="0">
              <button
                type="button"
                className={`menu-filter-chip${currentTag === ALL_TAGS ? " is-active" : ""}`}
                onClick={() => setActiveTag(ALL_TAGS)}
                aria-pressed={currentTag === ALL_TAGS}
              >
                {menu.allTagLabel}
              </button>

              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`menu-filter-chip${currentTag === tag ? " is-active" : ""}`}
                  onClick={() => setActiveTag(tag)}
                  aria-pressed={currentTag === tag}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className={`menu-grid${hasFilters ? " is-filtered" : ""}`}>
            {groupedItems.map((group, groupIndex) => {
              const headingId = `menu-group-${groupIndex + 1}`;

              return (
                <section className="menu-group" key={group.tag} aria-labelledby={headingId}>
                  <div className="menu-group-heading">
                    <h3 id={headingId}>{group.tag}</h3>
                    <span>{group.items.length}</span>
                  </div>
                  <ScrollHint />
                  <div className="menu-group-items" aria-label={group.tag} tabIndex="0">
                    {group.items.map((item, itemIndex) => (
                      <MenuItem
                        key={`${item.tag}-${item.name}`}
                        cardIndex={itemIndex + 1}
                        placeholderLabel={menu.visualSlotLabel}
                        placeholderHint={menu.visualSlotHint}
                        {...item}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="menu-empty">
            <h3>{menu.emptyTitle}</h3>
            <p>{menu.emptyDescription}</p>
            <button type="button" className="menu-reset-button" onClick={resetFilters}>
              {menu.clearFiltersLabel}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

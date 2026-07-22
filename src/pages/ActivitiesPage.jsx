import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SectionHeading } from "../components/common/SectionHeading.jsx";
import { ScrollHint } from "../components/common/ScrollHint.jsx";
import { getActivityCover, getActivityMedia } from "../config/assets.js";
import "../styles/pages/activities.css";

function ActivityMedia({ item, fallbackAlt, onImageOpen, playLabel, typeLabel }) {
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const description = item.description ?? item.caption ?? item.alt ?? fallbackAlt;

  return (
    <figure className="activity-media-item" data-media-type={item.type ?? "image"}>
      <span className="activity-media-type">{typeLabel}</span>
      {item.type === "video" && shouldLoadVideo ? (
        <video
          autoPlay
          controls
          playsInline
          preload="none"
          poster={item.poster}
          aria-label={item.alt ?? description}
        >
          <source src={item.src} type={item.mimeType ?? "video/mp4"} />
        </video>
      ) : item.type === "video" ? (
        <button
          className="activity-video-gate"
          type="button"
          aria-label={`${playLabel}: ${description}`}
          onClick={() => setShouldLoadVideo(true)}
        >
          {item.poster ? <img src={item.poster} alt="" loading="lazy" decoding="async" /> : null}
          <span aria-hidden="true">▶</span>
          <strong>{playLabel}</strong>
        </button>
      ) : (
        <button
          className="activity-image-open"
          type="button"
          aria-label={`${description} — ${fallbackAlt}`}
          onClick={onImageOpen}
        >
          <img
            src={item.src}
            alt={item.alt ?? description}
            loading="lazy"
            decoding="async"
          />
        </button>
      )}

      <figcaption>{description}</figcaption>
    </figure>
  );
}

function MediaLightbox({ closeLabel, item, nextLabel, onClose, onNext, onPrevious, previousLabel }) {
  const handleClose = useEffectEvent(onClose);
  const handleNext = useEffectEvent(onNext);
  const handlePrevious = useEffectEvent(onPrevious);

  useEffect(() => {
    const scrollPosition = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    function handleKeyDown(event) {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft") handlePrevious();
      if (event.key === "ArrowRight") handleNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("has-activity-lightbox");
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("has-activity-lightbox");
      document.body.style.overflow = previousBodyStyles.overflow;
      document.body.style.position = previousBodyStyles.position;
      document.body.style.top = previousBodyStyles.top;
      document.body.style.width = previousBodyStyles.width;
      window.scrollTo(0, scrollPosition);
    };
  }, []);

  return createPortal(
    <div className="activity-lightbox" role="dialog" aria-modal="true" aria-label={item.description}>
      <button className="activity-lightbox-backdrop" type="button" aria-label={closeLabel} onClick={onClose} />
      <div className="activity-lightbox-panel">
        <button className="activity-lightbox-close" type="button" aria-label={closeLabel} onClick={onClose}>×</button>
        <img src={item.src} alt={item.alt ?? item.description} />
        <p>{item.description}</p>
        <button className="activity-lightbox-nav is-previous" type="button" aria-label={previousLabel} onClick={onPrevious}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6" /></svg>
        </button>
        <button className="activity-lightbox-nav is-next" type="button" aria-label={nextLabel} onClick={onNext}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6" /></svg>
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function ActivitiesPage({ content }) {
  const { activities } = content;
  const [activeAlbumTone, setActiveAlbumTone] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const albumOriginScrollRef = useRef(0);
  const mediaItems = useMemo(
    () => [
      ...getActivityMedia(),
      ...activities.categories.flatMap((category) =>
        (category.media ?? []).map((item) => ({
          ...item,
          categoryLabel: category.label,
          categoryTone: category.tone,
        })),
      ),
    ],
    [activities.categories],
  );
  const albums = activities.categories
    .map((category) => ({
      ...category,
      cover: getActivityCover(category.tone),
      media: mediaItems.filter((item) => item.categoryTone === category.tone),
    }))
    .filter((album) => album.media.length > 0);
  const activeAlbum = albums.find((album) => album.tone === activeAlbumTone) ?? null;
  const activeAlbumImages = activeAlbum?.media.filter((item) => item.type === "image") ?? [];
  const lightboxItem = lightboxIndex === null ? null : activeAlbumImages[lightboxIndex];

  useEffect(() => {
    function handleAlbumPopState(event) {
      setActiveAlbumTone(event.state?.activityAlbum ?? null);
      setLightboxIndex(null);

      if (!event.state?.activityAlbum) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: albumOriginScrollRef.current, behavior: "auto" });
        });
      }
    }

    window.addEventListener("popstate", handleAlbumPopState);
    return () => window.removeEventListener("popstate", handleAlbumPopState);
  }, []);

  function openAlbum(tone) {
    const scrollPosition = window.scrollY;
    albumOriginScrollRef.current = scrollPosition;
    window.history.replaceState(
      { ...window.history.state, preserveScroll: true, activityScrollY: scrollPosition },
      "",
      window.location.href,
    );
    window.history.pushState(
      { preserveScroll: true, activityAlbum: tone, activityScrollY: scrollPosition },
      "",
      window.location.href,
    );
    setActiveAlbumTone(tone);
  }

  function closeAlbum() {
    if (window.history.state?.activityAlbum) {
      window.history.back();
      return;
    }

    setActiveAlbumTone(null);
    window.scrollTo({ top: albumOriginScrollRef.current, behavior: "auto" });
  }

  function showPreviousImage() {
    setLightboxIndex((index) => (index - 1 + activeAlbumImages.length) % activeAlbumImages.length);
  }

  function showNextImage() {
    setLightboxIndex((index) => (index + 1) % activeAlbumImages.length);
  }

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

        <section className="activities-gallery reveal-panel" aria-labelledby="activities-gallery-title">
          <div className="activities-gallery-heading">
            <div>
              <p className="meta-label">{activities.mediaLabel}</p>
              <h3 id="activities-gallery-title">{activities.galleryTitle}</h3>
              <p>{activities.galleryDescription}</p>
            </div>
            <strong>{mediaItems.length} {activities.mediaCountLabel}</strong>
          </div>

          {activeAlbum ? (
            <div className="activity-album-view">
              <div className="activity-album-toolbar">
                <button type="button" onClick={closeAlbum}>
                  <span aria-hidden="true">←</span> {activities.albumBackLabel}
                </button>
                <div>
                  <span>{activities.albumLabel}</span>
                  <strong>{activeAlbum.label}</strong>
                </div>
                <small>{activeAlbum.media.length} {activities.mediaCountLabel}</small>
              </div>

              <div className="activities-gallery-grid">
                {activeAlbum.media.map((item, index) => {
                  const imageIndex = item.type === "image" ? activeAlbumImages.indexOf(item) : -1;
                  return (
                  <ActivityMedia
                    item={item}
                    fallbackAlt={`${activeAlbum.label} ${index + 1}`}
                    onImageOpen={item.type === "image" ? () => setLightboxIndex(imageIndex) : undefined}
                    playLabel={activities.videoPlayLabel}
                    typeLabel={item.type === "video" ? activities.videoLabel : activities.imageLabel}
                    key={`${item.type}-${item.src}`}
                  />
                  );
                })}
              </div>
            </div>
          ) : albums.length ? (
            <div className="activity-album-grid">
              {albums.map((album) => {
                const fallbackCover = album.media.find((item) => item.type === "image") ?? album.media[0];
                return (
                <button
                  className="activity-album-folder"
                  type="button"
                  onClick={() => openAlbum(album.tone)}
                  key={album.tone}
                >
                  <span className="activity-album-tab" aria-hidden="true" />
                  <span className="activity-album-cover">
                    {album.cover || fallbackCover.poster || fallbackCover.type === "image" ? (
                      <img
                        src={album.cover ?? fallbackCover.poster ?? fallbackCover.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                    <span className="activity-album-count">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01" />
                      </svg>
                      {album.media.length} {activities.mediaCountLabel}
                    </span>
                  </span>
                  <span className="activity-album-info">
                    <strong>{album.label}</strong>
                    <small>{activities.albumLabel}</small>
                    <span>{activities.albumOpenLabel}</span>
                  </span>
                  <span className="activity-album-open" aria-hidden="true">•••</span>
                </button>
                );
              })}
            </div>
          ) : (
            <div className="activity-media-empty activities-gallery-empty">
              <span className="activity-media-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h7A2.5 2.5 0 0 1 16 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 4 17.5v-11Z" />
                  <path d="m16 9 4-2v10l-4-2V9Z" />
                  <path d="M7 15.5 9.5 13l2 2 1.5-1.5" />
                </svg>
              </span>
              <span>{activities.mediaEmptyText}</span>
            </div>
          )}
        </section>

        {lightboxItem ? (
          <MediaLightbox
            closeLabel={activities.lightboxCloseLabel}
            item={lightboxItem}
            nextLabel={activities.lightboxNextLabel}
            onClose={() => setLightboxIndex(null)}
            onNext={showNextImage}
            onPrevious={showPreviousImage}
            previousLabel={activities.lightboxPreviousLabel}
          />
        ) : null}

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

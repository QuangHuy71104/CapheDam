function getMenuMonogram(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

function getOptimizedMenuImage(image) {
  if (
    !image?.startsWith("/images/menu/") ||
    image.startsWith("/images/menu/generated/") ||
    !image.endsWith(".jpg")
  ) {
    return image;
  }

  return image
    .replace("/images/menu/", "/images/optimized/menu/")
    .replace(/\.jpg$/, ".webp");
}

export function MenuItem({
  name,
  tag,
  desc,
  price,
  note,
  image,
  imageAlt,
  placeholderLabel,
  placeholderHint,
  cardIndex,
}) {
  const hasImage = Boolean(image);
  const monogram = getMenuMonogram(name);
  const optimizedImage = getOptimizedMenuImage(image);
  const isSquareImage = optimizedImage?.endsWith("/sua_tuoi_ca_phe.webp");

  return (
    <article className="menu-card" style={{ "--card-index": cardIndex }}>
      <div className="menu-media">
        {hasImage ? (
          <div className="menu-media-surface">
            <img
              src={optimizedImage}
              alt={imageAlt ?? name}
              width="640"
              height={isSquareImage ? "640" : "853"}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          </div>
        ) : (
          <div className="menu-media-surface">
            <div className="menu-media-placeholder" aria-hidden="true">
              <span className="menu-media-label">{placeholderLabel}</span>
              <strong className="menu-media-monogram">{monogram}</strong>
              <small className="menu-media-name">{name}</small>
            </div>
          </div>
        )}

        <div className="menu-media-top">
          <span className="menu-tag">{tag}</span>
          <span className="menu-price">{price}</span>
        </div>
      </div>

      <div className="menu-body">
        <div className="menu-top">
          <h3>{name}</h3>
          <p className="menu-desc">{desc}</p>
        </div>

        <div className="menu-foot">
          <span className="menu-note">{note}</span>
          {!hasImage && placeholderHint ? (
            <span className="menu-slot-hint">{placeholderHint}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

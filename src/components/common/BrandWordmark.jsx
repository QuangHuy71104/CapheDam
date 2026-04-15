export function BrandWordmark({ brand, className = "" }) {
  const script = brand?.wordmark?.script ?? brand?.name ?? "";
  const display = brand?.wordmark?.display ?? "";
  const classes = ["brand-wordmark", className].filter(Boolean).join(" ");

  return (
    <span className={classes}>
      <span className="brand-wordmark-script">{script}</span>
      {display ? (
        <span className="brand-wordmark-display" data-text={display}>
          {display}
        </span>
      ) : null}
    </span>
  );
}

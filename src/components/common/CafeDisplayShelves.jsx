export function CafeDisplayShelves({ className = "" }) {
  const shelvesClassName = className
    ? `cafe-display-shelves ${className}`
    : "cafe-display-shelves";

  return (
    <div className={shelvesClassName} aria-hidden="true">
      <div className="cafe-shelf cafe-shelf-bottles">
        <div className="cafe-shelf-items">
          <span className="cafe-bottle cafe-bottle-green">
            <i className="cafe-bottle-cap" />
            <i className="cafe-bottle-neck" />
            <i className="cafe-bottle-body" />
          </span>
          <span className="cafe-bottle cafe-bottle-cream">
            <i className="cafe-bottle-cap" />
            <i className="cafe-bottle-neck" />
            <i className="cafe-bottle-body" />
          </span>
          <span className="cafe-bottle cafe-bottle-amber">
            <i className="cafe-bottle-cap" />
            <i className="cafe-bottle-neck" />
            <i className="cafe-bottle-body" />
          </span>
        </div>
        <span className="cafe-shelf-board" />
      </div>

      <div className="cafe-shelf cafe-shelf-coffee">
        <div className="cafe-shelf-items cafe-coffee-bags">
          <span className="cafe-coffee-bag cafe-coffee-bag-large">
            <i className="cafe-coffee-seal" />
            <i className="cafe-coffee-bean" />
          </span>
          <span className="cafe-coffee-bag cafe-coffee-bag-small">
            <i className="cafe-coffee-seal" />
            <i className="cafe-coffee-bean" />
          </span>
        </div>
        <span className="cafe-shelf-board" />
      </div>
    </div>
  );
}

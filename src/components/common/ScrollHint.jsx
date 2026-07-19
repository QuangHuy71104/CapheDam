export function ScrollHint({ className = "" }) {
  return (
    <p className={`mobile-scroll-hint${className ? ` ${className}` : ""}`} aria-hidden="true">
      <span>Vuốt ngang để xem thêm</span>
      <span className="mobile-scroll-hint-arrow">→</span>
    </p>
  );
}

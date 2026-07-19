function getScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function ScrollHint({ className = "" }) {
  const handleNextItem = (event) => {
    const scroller = event.currentTarget.nextElementSibling;

    if (!(scroller instanceof HTMLElement)) {
      return;
    }

    const items = Array.from(scroller.children).filter((item) => item instanceof HTMLElement);

    if (items.length < 2 || scroller.scrollWidth <= scroller.clientWidth) {
      return;
    }

    const scrollerRect = scroller.getBoundingClientRect();
    let currentIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    items.forEach((item, index) => {
      const distance = Math.abs(item.getBoundingClientRect().left - scrollerRect.left);

      if (distance < closestDistance) {
        closestDistance = distance;
        currentIndex = index;
      }
    });

    const nextItem = items[(currentIndex + 1) % items.length];

    nextItem.scrollIntoView({
      behavior: getScrollBehavior(),
      block: "nearest",
      inline: "start",
    });
  };

  return (
    <button
      type="button"
      className={`mobile-scroll-hint${className ? ` ${className}` : ""}`}
      onClick={handleNextItem}
      aria-label="Chuyển đến mục tiếp theo"
    >
      <span>Chạm để xem tiếp</span>
      <span className="mobile-scroll-hint-arrow" aria-hidden="true">→</span>
    </button>
  );
}

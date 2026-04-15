const SCREEN_CELLS = Array.from({ length: 12 }, (_, index) => index);

export function FloatingPosMockup({ isOpen = true }) {
  return (
    <div className="menu-pos-float" aria-hidden="true" data-open={isOpen ? "true" : "false"}>
      <div className="menu-pos-shell">
        <div className="menu-pos-monitor">
          <div className="menu-pos-screen">
            <div className="menu-pos-topbar">
              <span className="menu-pos-icon" />
              <span className="menu-pos-icon" />
              <span className="menu-pos-icon" />
              <span className="menu-pos-icon" />
              <span className="menu-pos-icon menu-pos-icon-wide" />
            </div>

            <div className="menu-pos-screen-body">
              <div className="menu-pos-sidebar">
                <span className="menu-pos-line menu-pos-line-mid" />
                <span className="menu-pos-line" />
                <span className="menu-pos-line menu-pos-line-short" />
                <span className="menu-pos-line" />
                <span className="menu-pos-line menu-pos-line-mid" />
                <span className="menu-pos-line menu-pos-line-short" />

                <div className="menu-pos-side-buttons">
                  <span className="menu-pos-button" />
                  <span className="menu-pos-button menu-pos-button-light" />
                </div>
              </div>

              <div className="menu-pos-grid">
                {SCREEN_CELLS.map((cell) => (
                  <div className="menu-pos-cell" key={cell} style={{ "--cell-index": cell + 1 }}>
                    <span className="menu-pos-thumb" />
                    <span className="menu-pos-label">
                      <span className="menu-pos-text menu-pos-text-main" />
                      <span className="menu-pos-text menu-pos-text-sub" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="menu-pos-neck" />
        <div className="menu-pos-cable" />

        <div className="menu-pos-body">
          <span className="menu-pos-body-cut" />
          <span className="menu-pos-side-slot" />
          <span className="menu-pos-badge" />
        </div>
      </div>
    </div>
  );
}

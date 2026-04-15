export function NonLaLamp({ className = "", style, isOpen = true }) {
  const lampClassName = className ? `nonla-lamp ${className}` : "nonla-lamp";

  return (
    <div className={lampClassName} style={style} data-open={isOpen ? "true" : "false"}>
      <div className="nonla-lamp-swing">
        <div className="nonla-scene">
          <div className="nonla-hanging-wire" />

          <div className="nonla-container">
            <div className="nonla-peak-binding" />
            <div className="nonla-hat-inside" />
            <div className="nonla-bulb-base" />
            <div className="nonla-bulb" />
            <div className="nonla-hat-front" />
          </div>
        </div>
      </div>
    </div>
  );
}

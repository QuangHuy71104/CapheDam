import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState } from "react";

function getClampedIndex(index, total) {
  if (!total) {
    return -1;
  }

  if (index < 0) {
    return 0;
  }

  if (index >= total) {
    return total - 1;
  }

  return index;
}

export function CustomSelect({
  id,
  name,
  value = "",
  options = [],
  placeholder = "",
  onChange,
  ariaLabelledBy,
  ariaDescribedBy,
  className = "",
  triggerClassName = "",
  menuClassName = "",
  optionClassName = "",
  hideSelectedOption = false,
  allowResetSelection = false,
  resetValue = "",
  disabled = false,
}) {
  const generatedId = useId();
  const controlId = id ?? `ui-select-${generatedId}`;
  const listboxId = `${controlId}-listbox`;
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const optionRefs = useRef([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [menuStyle, setMenuStyle] = useState(null);
  const allMenuOptions = options.filter((option) => !option.hideInMenu);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;
  const hasSelectedValue =
    selectedOption !== null && String(selectedOption.value ?? "").trim().length > 0;
  const filteredMenuOptions =
    hideSelectedOption && hasSelectedValue
      ? allMenuOptions.filter((option) => option.value !== value)
      : allMenuOptions;
  const menuOptions = filteredMenuOptions.length > 0 ? filteredMenuOptions : allMenuOptions;
  const selectedMenuIndex = menuOptions.findIndex((option) => option.value === value);
  const displayLabel = selectedOption?.triggerLabel ?? selectedOption?.label ?? placeholder;
  const labelledBy = ariaLabelledBy ? `${ariaLabelledBy} ${controlId}-value` : `${controlId}-value`;

  useEffect(() => {
    optionRefs.current = optionRefs.current.slice(0, menuOptions.length);
  }, [menuOptions.length]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const updateMenuPosition = () => {
      const triggerRect = triggerRef.current?.getBoundingClientRect();

      if (!triggerRect) {
        return;
      }

      const viewportPadding = 16;
      const menuGap = 10;
      const maxMenuHeight = 352;
      const availableBelow = window.innerHeight - triggerRect.bottom - viewportPadding - menuGap;
      const availableAbove = triggerRect.top - viewportPadding - menuGap;
      const shouldOpenUpward = availableBelow < 220 && availableAbove > availableBelow;
      const resolvedMaxHeight = Math.max(
        160,
        Math.min(maxMenuHeight, shouldOpenUpward ? availableAbove : availableBelow)
      );
      const resolvedWidth = Math.min(
        triggerRect.width,
        window.innerWidth - viewportPadding * 2
      );
      const resolvedLeft = Math.min(
        Math.max(triggerRect.left, viewportPadding),
        window.innerWidth - viewportPadding - resolvedWidth
      );
      const resolvedTop = shouldOpenUpward
        ? Math.max(viewportPadding, triggerRect.top - resolvedMaxHeight - menuGap)
        : Math.min(
            triggerRect.bottom + menuGap,
            window.innerHeight - viewportPadding - resolvedMaxHeight
          );

      setMenuStyle({
        top: `${resolvedTop}px`,
        left: `${resolvedLeft}px`,
        width: `${resolvedWidth}px`,
        maxHeight: `${resolvedMaxHeight}px`,
      });
    };

    const handlePointerDown = (event) => {
      if (
        !rootRef.current?.contains(event.target) &&
        !menuRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    const handleWindowBlur = () => {
      setIsOpen(false);
      setActiveIndex(-1);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);
    updateMenuPosition();

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex < 0) {
      return undefined;
    }

    const frameId = window.requestAnimationFrame(() => {
      optionRefs.current[activeIndex]?.focus();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [activeIndex, isOpen]);

  const focusTrigger = () => {
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const openMenu = (preferredIndex = selectedMenuIndex >= 0 ? selectedMenuIndex : 0) => {
    if (disabled || menuOptions.length === 0) {
      return;
    }

    setActiveIndex(getClampedIndex(preferredIndex, menuOptions.length));
    setIsOpen(true);
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    setIsOpen(false);
    setActiveIndex(-1);
    setMenuStyle(null);

    if (restoreFocus) {
      focusTrigger();
    }
  };

  const commitSelection = (nextValue) => {
    const shouldResetSelection =
      allowResetSelection &&
      hasSelectedValue &&
      String(nextValue ?? "") === String(value ?? "");

    if (shouldResetSelection) {
      onChange?.(resetValue);
      closeMenu({ restoreFocus: true });
      return;
    }

    if (nextValue !== value) {
      onChange?.(nextValue);
    }

    closeMenu({ restoreFocus: true });
  };

  const moveActiveIndex = (direction) => {
    setActiveIndex((currentIndex) => {
      if (!menuOptions.length) {
        return -1;
      }

      if (currentIndex < 0) {
        return selectedMenuIndex >= 0 ? selectedMenuIndex : 0;
      }

      return (currentIndex + direction + menuOptions.length) % menuOptions.length;
    });
  };

  const handleTriggerKeyDown = (event) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        openMenu(selectedMenuIndex >= 0 ? selectedMenuIndex : 0);
        break;
      case "ArrowUp":
        event.preventDefault();
        openMenu(selectedMenuIndex >= 0 ? selectedMenuIndex : menuOptions.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (isOpen) {
          closeMenu();
        } else {
          openMenu();
        }
        break;
      case "Home":
        event.preventDefault();
        openMenu(0);
        break;
      case "End":
        event.preventDefault();
        openMenu(menuOptions.length - 1);
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          closeMenu();
        }
        break;
      default:
        break;
    }
  };

  const handleOptionKeyDown = (event, nextValue) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActiveIndex(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActiveIndex(-1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(menuOptions.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        commitSelection(nextValue);
        break;
      case "Escape":
        event.preventDefault();
        closeMenu({ restoreFocus: true });
        break;
      case "Tab":
        setIsOpen(false);
        setActiveIndex(-1);
        break;
      default:
        break;
    }
  };

  return (
    <div
      ref={rootRef}
      className={`ui-select${isOpen ? " is-open" : ""}${disabled ? " is-disabled" : ""}${
        className ? ` ${className}` : ""
      }`}
    >
      {name ? <input type="hidden" name={name} value={value} /> : null}

      <button
        id={controlId}
        ref={triggerRef}
        type="button"
        className={`ui-select-trigger${triggerClassName ? ` ${triggerClassName}` : ""}`}
        aria-controls={isOpen ? listboxId : undefined}
        aria-describedby={ariaDescribedBy}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={labelledBy}
        data-empty={!hasSelectedValue || !displayLabel}
        disabled={disabled}
        onClick={() => {
          if (isOpen) {
            closeMenu();
            return;
          }

          openMenu();
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="ui-select-value" id={`${controlId}-value`}>
          {displayLabel || placeholder}
        </span>
        <span className="ui-select-indicator" aria-hidden="true">
          <svg viewBox="0 0 20 20" focusable="false">
            <path d="M5.5 7.5L10 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </span>
      </button>

      {isOpen && typeof document !== "undefined" && menuStyle
        ? createPortal(
            <div
              ref={menuRef}
              id={listboxId}
              className={`ui-select-menu${menuClassName ? ` ${menuClassName}` : ""}`}
              role="listbox"
              aria-labelledby={labelledBy}
              data-hide-selected={hideSelectedOption || undefined}
              style={menuStyle}
            >
              {menuOptions.map((option, index) => {
                const isSelected = option.value === value;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={option.value}
                    ref={(node) => {
                      optionRefs.current[index] = node;
                    }}
                    type="button"
                    id={`${controlId}-option-${index}`}
                    role="option"
                    className={`ui-select-option${optionClassName ? ` ${optionClassName}` : ""}`}
                    aria-selected={isSelected}
                    data-active={isActive || undefined}
                    data-empty={String(option.value ?? "").trim().length === 0 || undefined}
                    data-selected={isSelected || undefined}
                    onClick={() => commitSelection(option.value)}
                    onKeyDown={(event) => handleOptionKeyDown(event, option.value)}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <span className="ui-select-option-copy">
                      <span className="ui-select-option-label">{option.label}</span>
                      {option.description ? (
                        <span className="ui-select-option-description">{option.description}</span>
                      ) : null}
                    </span>

                    <span className="ui-select-option-check" aria-hidden="true">
                      <svg viewBox="0 0 20 20" focusable="false">
                        <path
                          d="M5 10.2l3.1 3.1L15 6.6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}

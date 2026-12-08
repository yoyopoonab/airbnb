import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./MapChip.css";

export type MapChipState = "default" | "hover" | "pressed";

export interface MapChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Chip label text (e.g., "$99") */
  children: ReactNode;
  /** Visual state for Storybook visualization */
  state?: MapChipState;
  /** Whether the chip is favorited (shows heart icon) */
  favorited?: boolean;
  /** Whether the chip is viewed (light gray background) */
  viewed?: boolean;
  /** Controlled selected state */
  selected?: boolean;
  /** Default selected state for uncontrolled usage */
  defaultSelected?: boolean;
  /** Callback when selected state changes */
  onSelectedChange?: (selected: boolean) => void;
  /** Whether the chip is disabled */
  disabled?: boolean;
}

/**
 * A map chip for displaying price/info on map overlays.
 * Uses a button element for proper keyboard interaction.
 * Supports both controlled and uncontrolled selection state.
 */
export const MapChip = forwardRef<HTMLButtonElement, MapChipProps>(function MapChip(
  { children, state = "default", favorited = false, viewed = false, selected, defaultSelected = false, onSelectedChange, disabled = false, className, onClick, ...rest },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected);

  // Determine if we're in controlled or uncontrolled mode
  const isControlled = selected !== undefined;
  const isSelected = isControlled ? selected : internalSelected;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      const newSelected = !isSelected;
      if (!isControlled) {
        setInternalSelected(newSelected);
      }
      onSelectedChange?.(newSelected);
    }
    onClick?.(event);
  };

  const classes = [
    "ds-map-chip",
    state !== "default" && `ds-map-chip--${state}`,
    isSelected && "ds-map-chip--selected",
    viewed && !isSelected && "ds-map-chip--viewed",
    favorited && "ds-map-chip--favorited",
    disabled && "ds-map-chip--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-map-chip"
      aria-pressed={isSelected}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
      {favorited && (
        <svg className="ds-map-chip__heart" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z" fill="currentColor" />
        </svg>
      )}
    </button>
  );
});

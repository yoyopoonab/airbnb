import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export type ChipState = "default" | "hover" | "pressed" | "focus" | "selected";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Chip label text */
  children: ReactNode;
  /** Visual state for Storybook visualization (overrides interactive state) */
  state?: ChipState;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Controlled selected state */
  selected?: boolean;
  /** Default selected state for uncontrolled usage */
  defaultSelected?: boolean;
  /** Callback when selected state changes */
  onSelectedChange?: (selected: boolean) => void;
}

/**
 * A chip for filtering or tagging options.
 * Uses a button element for proper keyboard interaction.
 * Supports both controlled and uncontrolled selection state.
 */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { children, state, disabled = false, selected, defaultSelected = false, onSelectedChange, className, onClick, ...rest },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(defaultSelected);
  
  // Determine if we're in controlled or uncontrolled mode
  const isControlled = selected !== undefined;
  const isSelected = isControlled ? selected : internalSelected;
  
  // Determine the effective state for styling
  // If state prop is provided (Storybook), use it; otherwise use interactive state
  const effectiveState = state ?? (isSelected ? "selected" : "default");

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
    "ds-chip",
    effectiveState !== "default" && `ds-chip--${effectiveState}`,
    disabled && "ds-chip--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chip"
      aria-pressed={isSelected}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
});

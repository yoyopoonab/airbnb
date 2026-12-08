import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";
import "./Dropdown.css";

export type DropdownState = "default" | "hover" | "focus" | "loading";

export interface DropdownProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Optional label text above the input */
  label?: string;
  /** Show credit card icon inside input */
  icon?: boolean;
  /** Visual state for Storybook visualization */
  state?: DropdownState;
}

/**
 * A dropdown input field with optional label, icon, and loading state.
 * Uses the native `input` element for proper form handling and accessibility.
 */
export const Dropdown = forwardRef<HTMLInputElement, DropdownProps>(function Dropdown(
  { label, icon = false, state = "default", disabled = false, className, id: idProp, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;

  const classes = [
    "ds-dropdown",
    state !== "default" && `ds-dropdown--${state}`,
    disabled && "ds-dropdown--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-dropdown">
      {label && (
        <label className="ds-dropdown__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ds-dropdown__input">
        {icon && state !== "loading" && (
          <svg className="ds-dropdown__icon" width="42" height="31" viewBox="0 0 42 31" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" />
            <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
            <circle cx="32" cy="25" r="1" fill="currentColor" />
            <circle cx="36.0012" cy="25.0009" r="0.999835" fill="currentColor" />
          </svg>
        )}
        {state === "loading" ? (
          <div className="ds-dropdown__loading">
            <svg width="36" height="8" viewBox="0 0 36 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="4" cy="4" r="4" fill="white" />
              <circle cx="18" cy="4" r="4" fill="#B0B0B0" />
              <circle cx="32" cy="4" r="4" fill="#222222" />
            </svg>
          </div>
        ) : (
          <input
            ref={ref}
            id={id}
            type="text"
            className="ds-dropdown__field"
            disabled={disabled}
            {...rest}
          />
        )}
        {state !== "loading" && (
          <svg className="ds-dropdown__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
});

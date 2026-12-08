import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./Input.css";

export type InputState = "default" | "hover" | "filled" | "focus";
export type InputStatus = "default" | "error";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Label text above the input */
  label?: string;
  /** Helper text below the input */
  helperText?: string;
  /** Icon on the right side of the input */
  icon?: ReactNode;
  /** Visual state for Storybook visualization */
  state?: InputState;
  /** Status variant (default or error) */
  status?: InputStatus;
  /** Error message (shown when status="error") */
  errorMessage?: string;
}

/**
 * A text input field with optional label, helper text, icon, and error state.
 * Uses the native `input` element for proper form handling and accessibility.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, icon, state = "default", status = "default", errorMessage, className, id: idProp, value, defaultValue, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  const isError = status === "error";
  const isFilled = state === "filled" || (value !== undefined && value !== "") || (defaultValue !== undefined && defaultValue !== "");

  const classes = [
    "ds-input",
    isError && "ds-input--error",
    isFilled && "ds-input--filled",
    state !== "default" && `ds-input--${state}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-input">
      {label && (
        <label className="ds-input__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ds-input__field">
        <input
          ref={ref}
          id={id}
          type="text"
          className="ds-input__input"
          aria-invalid={isError || undefined}
          aria-describedby={isError ? errorId : helperText ? helperId : undefined}
          value={value}
          defaultValue={defaultValue}
          {...rest}
        />
        {icon && <div className="ds-input__icon">{icon}</div>}
      </div>
      {isError && errorMessage && (
        <div className="ds-input__error" id={errorId}>
          <svg className="ds-input__error-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1ZM8 4C8.55228 4 9 4.44772 9 5V8C9 8.55228 8.55228 9 8 9C7.44772 9 7 8.55228 7 8V5C7 4.44772 7.44772 4 8 4ZM8 11C8.55228 11 9 11.4477 9 12C9 12.5523 8.55228 13 8 13C7.44772 13 7 12.5523 7 12C7 11.4477 7.44772 11 8 11Z" fill="currentColor" />
          </svg>
          <span>{errorMessage}</span>
        </div>
      )}
      {!isError && helperText && (
        <div className="ds-input__helper" id={helperId}>
          {helperText}
        </div>
      )}
    </div>
  );
});

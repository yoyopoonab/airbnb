import { forwardRef, useId, useRef } from "react";
import type { InputHTMLAttributes } from "react";
import { assignRefs } from "../../lib/refs";
import "./CheckboxesWithLabels.css";

export interface CheckboxesWithLabelsProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Label text */
  label?: string;
  /** Optional description/subtext */
  description?: string;
  /** Size variant */
  size?: "sm" | "md";
}

/**
 * Checkboxes with labels - A checkbox component with label and optional description.
 * Matches Figma design node 209:1419.
 */
export const CheckboxesWithLabels = forwardRef<HTMLInputElement, CheckboxesWithLabelsProps>(function CheckboxesWithLabels(
  { label, description, size = "md", className, checked, defaultChecked, onChange, ...rest },
  ref,
) {
  const autoId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const classes = [
    "ds-checkbox",
    "ds-checkboxes-with-labels",
    `ds-checkbox--${size}`,
    `ds-checkboxes-with-labels--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-checkboxeswithlabels">
      <input
        ref={assignRefs(ref, inputRef)}
        id={autoId}
        type="checkbox"
        className="ds-checkbox__field"
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        {...rest}
      />
      <div className="ds-checkbox__box">
        <svg className="ds-checkbox__check" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {(label || description) && (
        <div className="ds-checkbox__text ds-checkboxes-with-labels__text">
          {label && <label htmlFor={autoId} className="ds-checkbox__label ds-checkboxes-with-labels__label">{label}</label>}
          {description && <span className="ds-checkbox__description ds-checkboxes-with-labels__description">{description}</span>}
        </div>
      )}
    </div>
  );
});

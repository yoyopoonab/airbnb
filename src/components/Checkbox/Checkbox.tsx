import { forwardRef, useId, useRef } from "react";
import type { InputHTMLAttributes } from "react";
import { assignRefs } from "../../lib/refs";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {}

/**
 * A checkbox for turning one option on or off.
 *
 * Uses the native `input[type=checkbox]` — the browser takes care of the keyboard (Space), form submission and what screen readers announce.
 * The ref points to the input (so a form library's register attaches to it directly).
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { className, id: idProp, checked, defaultChecked, onChange, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const input = useRef<HTMLInputElement | null>(null);

  const classes = ["ds-checkbox", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-checkbox">
      <input
        ref={assignRefs(ref, input)}
        id={id}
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
    </div>
  );
});

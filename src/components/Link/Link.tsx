import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";
import { useText } from "../../lib/i18n";

export type LinkVariant = "subtle" | "legal" | "pill";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Type — `subtle` is black text, `legal` is blue underlined text, `pill` is button-style */
  variant?: LinkVariant;
  /** Figma: Icon — shows right arrow after text */
  hasIcon?: boolean;
  /** Figma: External — opens in a new window and tells screen readers that it does. */
  external?: boolean;
  children?: ReactNode;
}

/**
 * A text link. Use it only to go to another page — to run an action, use Button.
 * Focus state shows a border around the text (via :focus-visible).
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = "subtle", hasIcon = false, external = false, className, children, href, target, rel, ...rest },
  ref,
) {
  const t = useText();
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    hasIcon && "ds-link--has-icon",
    external && "ds-link--external",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      href={href}
      target={external ? (target ?? "_blank") : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      {...rest}
    >
      {children}
      {hasIcon && (
        <svg className="ds-link__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden focusable="false">
          <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {external ? (
        <>
          <svg className="ds-link__external" viewBox="0 0 16 16" width="12" height="12" aria-hidden focusable="false">
            <path d="M9 3h4v4M13 3L7 9M11 9.5V13H3V5h3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="ds-link__sr">{t.newWindow}</span>
        </>
      ) : null}
    </a>
  );
});

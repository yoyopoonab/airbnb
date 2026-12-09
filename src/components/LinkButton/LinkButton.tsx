import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./LinkButton.css";

export type LinkButtonIcon = "grid" | "share" | "heart";

export interface LinkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon to display */
  icon?: LinkButtonIcon;
  /** Button text */
  children?: ReactNode;
  /** Accessible label */
  label?: string;
}

// Icon SVGs
const icons: Record<LinkButtonIcon, ReactNode> = {
  grid: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="2" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2" y="9" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="5" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  share: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 2V10M8 2L5 5M8 2L11 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 10V13H13V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  heart: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14s-5.5-3.5-5.5-7A2.5 2.5 0 018 5a2.5 2.5 0 015.5 2c0 3.5-5.5 7-5.5 7z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
};

/** LinkButton component - pill-shaped button with icon and text */
export function LinkButton({ icon, children, label, className, ...rest }: LinkButtonProps) {
  const classes = ["ds-linkbutton", className].filter(Boolean).join(" ");
  const iconContent = icon ? icons[icon] : null;

  return (
    <button className={classes} type="button" aria-label={label} data-testid="ds-linkbutton" {...rest}>
      {iconContent && <span className="ds-linkbutton__icon">{iconContent}</span>}
      {children && <span className="ds-linkbutton__text">{children}</span>}
    </button>
  );
}

export default LinkButton;

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./IconButton.css";

export type IconButtonType = "primary" | "secondary";
export type IconButtonIcon = "heart" | "arrowRight" | "chevronLeft" | "chevronRight" | "user";
export type IconButtonSize = "s" | "l";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Figma: Type - Primary (filled) or Secondary (outlined) */
  variant?: IconButtonType;
  /** Figma: Icon name */
  icon?: IconButtonIcon;
  /** Figma: Size */
  size?: IconButtonSize;
  /** Figma: Favourited state (for heart icon) */
  favourited?: boolean;
  /** Accessible label */
  label: string;
  children?: ReactNode;
}

// Icon SVGs
const icons: Record<IconButtonIcon | "heartFilled", ReactNode> = {
  heart: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14s-5.5-3.5-5.5-7A2.5 2.5 0 018 5a2.5 2.5 0 015.5 2c0 3.5-5.5 7-5.5 7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  heartFilled: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 14s-5.5-3.5-5.5-7A2.5 2.5 0 018 5a2.5 2.5 0 015.5 2c0 3.5-5.5 7-5.5 7z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  arrowRight: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  chevronLeft: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  user: (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

/** Icon Button component matching Figma design with multiple icons and states */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "secondary", icon = "user", size = "l", favourited = false, label, className, children, disabled, ...rest },
  ref,
) {
  const classes = [
    "ds-iconbutton",
    `ds-iconbutton--${variant}`,
    `ds-iconbutton--${size}`,
    favourited && "ds-iconbutton--favourited",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const iconContent = favourited && icon === "heart" ? icons.heartFilled : icons[icon];

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-iconbutton"
      aria-label={label}
      title={label}
      disabled={disabled}
      {...rest}
    >
      <span className="ds-iconbutton__icon" aria-hidden>
        {iconContent ?? children}
      </span>
    </button>
  );
});

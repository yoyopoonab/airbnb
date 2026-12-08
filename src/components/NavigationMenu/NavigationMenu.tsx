import { forwardRef } from "react";
import type { ReactNode } from "react";
import "./NavigationMenu.css";

export interface NavigationMenuItem {
  label: string;
  href?: string;
  onClick?: () => void;
  bold?: boolean;
}

export interface NavigationMenuProps {
  items: NavigationMenuItem[];
  separatorIndex?: number;
  className?: string;
}

/**
 * A navigation dropdown menu for user actions (Sign up, Log in, Host options, Help).
 * Typically shown in the header navigation.
 */
export const NavigationMenu = forwardRef<HTMLElement, NavigationMenuProps>(function NavigationMenu(
  { items, separatorIndex = 1, className },
  ref,
) {
  const classes = ["ds-navigation-menu", className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} role="menu" data-testid="ds-navigation-menu">
      {items.map((item, index) => (
        <div key={index}>
          <a
            className={`ds-navigation-menu__item ${item.bold ? "ds-navigation-menu__item--bold" : ""}`}
            href={item.href}
            role="menuitem"
            onClick={(e) => {
              if (!item.href) {
                e.preventDefault();
              }
              item.onClick?.();
            }}
          >
            {item.label}
          </a>
          {index === separatorIndex && <div className="ds-navigation-menu__separator" />}
        </div>
      ))}
    </nav>
  );
});

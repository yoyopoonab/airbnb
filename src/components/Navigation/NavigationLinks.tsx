import "./Navigation.css";

export type NavigationLinkState = "default" | "hover" | "pressed";

export interface NavigationLink {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface NavigationLinksProps {
  links: NavigationLink[];
  state?: NavigationLinkState;
  className?: string;
}

/**
 * Navigation links for pre-login state.
 * Shows: Trips, Wishlists, Discover, Featured Stay
 */
export function NavigationLinks({ links, state = "default", className }: NavigationLinksProps) {
  const classes = ["ds-navigation-links", className].filter(Boolean).join(" ");

  return (
    <nav className={classes} data-testid="ds-navigation-links">
      {links.map((link) => {
        const linkClasses = [
          "ds-navigation-links__link",
          state === "hover" && "ds-navigation-links__link--hover",
          state === "pressed" && "ds-navigation-links__link--pressed",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <a
            key={link.label}
            href={link.href || "#"}
            className={linkClasses}
            onClick={(e) => {
              if (!link.href) {
                e.preventDefault();
              }
              link.onClick?.();
            }}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}

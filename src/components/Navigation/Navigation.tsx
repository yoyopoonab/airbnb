import { useState } from "react";
import type { ReactNode } from "react";
import "./Navigation.css";

// Search Icon Component
const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 15L11.2825 11.2825M13 7C13 10.3137 10.3137 13 7 13C3.68629 13 1 10.3137 1 7C1 3.68629 3.68629 1 7 1C10.3137 1 13 3.68629 13 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Globe Icon Component
const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8.75" cy="8.75" r="8" stroke="currentColor" strokeWidth="1.5"/>
    <ellipse cx="8.75" cy="8.75" rx="3" ry="8" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="0.75" y1="9" x2="16.75" y2="9" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

// Menu Icon Component
const MenuIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4H14M2 8H14M2 12H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// User Avatar Component
const UserAvatar = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
  </svg>
);

// Airbnb Logo Component
const AirbnbLogo = () => (
  <div className="ds-navigation__logo">
    <img src="/src/assets/airbnb-logo.svg" alt="Airbnb" width="102" height="32" />
  </div>
);

// SearchPillCompact Component
export interface SearchPillCompactProps {
  onClick?: () => void;
  onSegmentClick?: (segment: "anywhere" | "anyweek" | "guests") => void;
  className?: string;
}

export function SearchPillCompact({ onClick, onSegmentClick, className }: SearchPillCompactProps) {
  return (
    <div className={`ds-search-pill-compact ${className || ""}`} onClick={onClick} role="button" tabIndex={0} aria-label="Search" data-testid="ds-search-pill-compact">
      <div className="ds-search-pill-compact__segments">
        <button className="ds-search-pill-compact__segment" onClick={() => onSegmentClick?.("anywhere")} aria-label="Anywhere">
          <span className="ds-search-pill-compact__label">Anywhere</span>
        </button>
        <span className="ds-search-pill-compact__divider" />
        <button className="ds-search-pill-compact__segment" onClick={() => onSegmentClick?.("anyweek")} aria-label="Any week">
          <span className="ds-search-pill-compact__label">Any week</span>
        </button>
        <span className="ds-search-pill-compact__divider" />
        <button className="ds-search-pill-compact__segment" onClick={() => onSegmentClick?.("guests")} aria-label="Add guests">
          <span className="ds-search-pill-compact__placeholder">Add guests</span>
        </button>
      </div>
      <button className="ds-search-pill-compact__button" onClick={onClick} aria-label="Search">
        <SearchIcon />
      </button>
    </div>
  );
}

// SearchPillExpanded Component
export interface SearchPillExpandedProps {
  onSearchClick?: () => void;
  onFieldClick?: (field: "where" | "checkin" | "checkout" | "who") => void;
  className?: string;
}

export function SearchPillExpanded({ onSearchClick, onFieldClick, className }: SearchPillExpandedProps) {
  return (
    <div className={`ds-search-pill-expanded ${className || ""}`} role="search" aria-label="Expanded search" data-testid="ds-search-pill-expanded">
      <button className="ds-search-pill-expanded__field" onClick={() => onFieldClick?.("where")} aria-label="Where">
        <span className="ds-search-pill-expanded__title">Where</span>
        <span className="ds-search-pill-expanded__subtitle">Search destinations</span>
      </button>
      <span className="ds-search-pill-expanded__divider" />
      <button className="ds-search-pill-expanded__field" onClick={() => onFieldClick?.("checkin")} aria-label="Check in">
        <span className="ds-search-pill-expanded__title">Check in</span>
        <span className="ds-search-pill-expanded__subtitle">Add dates</span>
      </button>
      <span className="ds-search-pill-expanded__divider" />
      <button className="ds-search-pill-expanded__field" onClick={() => onFieldClick?.("checkout")} aria-label="Check out">
        <span className="ds-search-pill-expanded__title">Check out</span>
        <span className="ds-search-pill-expanded__subtitle">Add dates</span>
      </button>
      <span className="ds-search-pill-expanded__divider" />
      <button className="ds-search-pill-expanded__field" onClick={() => onFieldClick?.("who")} aria-label="Who">
        <span className="ds-search-pill-expanded__title">Who</span>
        <span className="ds-search-pill-expanded__subtitle">Add guests</span>
      </button>
      <button className="ds-search-pill-expanded__button" onClick={onSearchClick} aria-label="Search">
        <SearchIcon />
      </button>
    </div>
  );
}

// NavigationHeader Component
export interface NavigationHeaderProps {
  logo?: ReactNode;
  onSearchClick?: () => void;
  onHostClick?: () => void;
  onGlobeClick?: () => void;
  onUserMenuClick?: () => void;
  onSignInClick?: () => void;
  hasNotification?: boolean;
  isExpanded?: boolean;
  isLoggedIn?: boolean;
  className?: string;
}

export function NavigationHeader({
  logo,
  onSearchClick,
  onHostClick,
  onGlobeClick,
  onUserMenuClick,
  onSignInClick,
  hasNotification = false,
  isExpanded = false,
  isLoggedIn = true,
  className,
}: NavigationHeaderProps) {
  return (
    <nav className={`ds-navigation ds-navigation-header ${className || ""}`} aria-label="Main navigation" data-testid="ds-navigation">
      <div className="ds-navigation-header__left">
        {logo || <AirbnbLogo />}
      </div>

      {isLoggedIn ? (
        <div className="ds-navigation-header__center">
          {isExpanded ? (
            <SearchPillExpanded />
          ) : (
            <SearchPillCompact onClick={onSearchClick} />
          )}
        </div>
      ) : (
        <div className="ds-navigation-header__center">
          <nav className="ds-navigation-links" aria-label="Main navigation links">
            <div className="ds-nav-dropdown">
              <a href="#" className="ds-navigation-links__link">Discover</a>
              <ul className="ds-nav-dropdown-menu" role="menu">
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Travelers' stories</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Travel stories</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Travel games</a></li>
              </ul>
            </div>
            <div className="ds-nav-dropdown">
              <a href="#" className="ds-navigation-links__link">Review</a>
              <ul className="ds-nav-dropdown-menu" role="menu">
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Write a review</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">My reviews</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Review guidelines</a></li>
              </ul>
            </div>
            <div className="ds-nav-dropdown">
              <a href="#" className="ds-navigation-links__link">Plan with AI</a>
              <ul className="ds-nav-dropdown-menu" role="menu">
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Trip planner</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Recommendations</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Suggestions</a></li>
              </ul>
            </div>
            <div className="ds-nav-dropdown">
              <a href="#" className="ds-navigation-links__link">Featured Stay</a>
              <ul className="ds-nav-dropdown-menu" role="menu">
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Top picks</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Editor's choice</a></li>
                <li><a href="#" className="ds-nav-dropdown-item" role="menuitem">Guest favorites</a></li>
              </ul>
            </div>
          </nav>
        </div>
      )}

      <div className="ds-navigation-header__right">
        {isLoggedIn ? (
          <>
            <button className="ds-navigation-header__host-link" onClick={onHostClick}>
              Become a host
            </button>
            <button className="ds-navigation-header__globe-button" onClick={onGlobeClick} aria-label="Choose language">
              <GlobeIcon />
            </button>
            <button className="ds-navigation-header__user-menu" onClick={onUserMenuClick} aria-label="User menu">
              <MenuIcon />
              <span className="ds-navigation-header__avatar">
                <UserAvatar />
              </span>
              {hasNotification && <span className="ds-navigation-header__notification-badge" />}
            </button>
          </>
        ) : (
          <>
            <button className="ds-navigation-header__globe-currency" onClick={onGlobeClick} aria-label="Choose language and currency">
              <GlobeIcon />
              <span className="ds-navigation-header__currency">USD</span>
            </button>
            <button className="ds-navigation-header__signin-button" onClick={onSignInClick}>
              Sign in
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// Interactive Navigation Header with toggle
export interface InteractiveNavigationHeaderProps extends Omit<NavigationHeaderProps, "isExpanded"> {
  initialExpanded?: boolean;
}

export function InteractiveNavigationHeader({
  initialExpanded = false,
  ...props
}: InteractiveNavigationHeaderProps) {
  const [isExpanded, setIsExpanded] = useState(initialExpanded);

  return (
    <NavigationHeader
      {...props}
      isExpanded={isExpanded}
      onSearchClick={() => setIsExpanded(!isExpanded)}
    />
  );
}

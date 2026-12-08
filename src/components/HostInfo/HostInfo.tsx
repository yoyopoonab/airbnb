import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./HostInfo.css";

export interface HostInfoProps extends HTMLAttributes<HTMLDivElement> {
  /** Host name */
  name?: string;
  /** Show Superhost badge */
  isSuperhost?: boolean;
  /** Summary line (guests, bedrooms, etc.) */
  summary?: string;
  /** Host description text */
  description?: string;
  /** Avatar image URL (shows placeholder if not provided) */
  avatarUrl?: string;
}

// Superhost badge icon SVG
const SuperhostIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="currentColor" />
  </svg>
);

// Avatar placeholder SVG
const AvatarPlaceholder = () => (
  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="40" cy="40" r="40" fill="var(--color-neutral-02)" />
    <circle cx="40" cy="29" r="11" fill="var(--color-neutral-07)" />
    <path d="M18 62C18 52.059 28.059 44 40 44C51.941 44 62 52.059 62 62" fill="var(--color-neutral-07)" />
  </svg>
);

/**
 * HostInfo component displaying host details with avatar, name, badge, and description.
 * Horizontal layout: avatar on left, content on right.
 */
export const HostInfo = forwardRef<HTMLDivElement, HostInfoProps>(function HostInfo(
  { name = "Claire Vance", isSuperhost = true, summary, description, avatarUrl, className, ...rest },
  ref,
) {
  const classes = ["ds-host-info", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-host-info" {...rest}>
      {/* Avatar */}
      <div className="ds-host-info__avatar">
        {avatarUrl ? (
          <img src={avatarUrl} alt={name} className="ds-host-info__avatar-img" />
        ) : (
          <AvatarPlaceholder />
        )}
      </div>

      {/* Content */}
      <div className="ds-host-info__content">
        <div className="ds-host-info__header">
          <h3 className="ds-host-info__name">Hosted by {name}</h3>
          {isSuperhost && (
            <span className="ds-host-info__badge">
              <SuperhostIcon />
              <span>Superhost</span>
            </span>
          )}
        </div>
        {summary && <p className="ds-host-info__summary">{summary}</p>}
        {description && <p className="ds-host-info__description">{description}</p>}
      </div>
    </div>
  );
});

export default HostInfo;

import { forwardRef } from "react";
import type { ReactNode } from "react";
import "./Callout.css";
import { CalloutIcon } from "../CalloutIcon";

export type CalloutVariant = "property-highlight" | "cancelation";

export interface CalloutProps {
  variant: CalloutVariant;
  // Property Highlight props
  title?: string;
  description?: string;
  icon?: ReactNode;
  // Cancelation props
  reservationTitle?: string;
  status?: string;
  propertyName?: string;
  reservationCode?: string;
  image?: ReactNode;
  className?: string;
}

/**
 * Callout component for highlighted information boxes.
 * Supports two variants: property-highlight and cancelation.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  {
    variant,
    title,
    description,
    icon,
    reservationTitle,
    status,
    propertyName,
    reservationCode,
    image,
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callout", `ds-callout--${variant}`, className].filter(Boolean).join(" ");

  if (variant === "property-highlight") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
        <div className="ds-callout__content">
          <p className="ds-callout__text">
            <span className="ds-callout__text-bold">{title}</span> {description}
          </p>
        </div>
        <CalloutIcon type="diamond" />
      </div>
    );
  }

  if (variant === "cancelation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
        <p className="ds-callout__title">{reservationTitle}</p>
        <div className="ds-callout__details">
          <div className="ds-callout__image">{image}</div>
          <div className="ds-callout__info">
            {status && <p className="ds-callout__status">{status}</p>}
            <div className="ds-callout__info-text">
              {propertyName && <p className="ds-callout__property-name">{propertyName}</p>}
              {reservationCode && <p className="ds-callout__reservation-code">{reservationCode}</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
});

import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "listing" | "stay" | "content" | "text" | "article" | "guide" | "hero" | "promo" | "reservation";

export interface PriceBreakdownItem {
  label: string;
  amount: string;
  discount?: boolean;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Card variant */
  variant?: CardVariant;
  /** Image URL for listing/stay/content/article variants */
  image?: string;
  /** Card title */
  title?: string;
  /** Location text */
  location?: string;
  /** Rating value */
  rating?: string;
  /** Price text */
  price?: string;
  /** Original price (for discount) */
  originalPrice?: string;
  /** Heart button click handler */
  onFavorite?: () => void;
  /** Content for text/content variants */
  children?: ReactNode;
  /** Label text for guide/promo variants */
  label?: string;
  /** Description/subtitle for hero/promo variants */
  description?: string;
  /** Button text for guide/hero/promo variants */
  buttonText?: string;
  /** Button click handler for guide/hero/promo variants */
  onButtonClick?: () => void;
  /** Badge text for hero variant */
  badgeText?: string;
  /** Check-in date for reservation variant */
  checkIn?: string;
  /** Check-out date for reservation variant */
  checkOut?: string;
  /** Number of guests for reservation variant */
  guests?: string;
  /** Price breakdown items for reservation variant */
  priceBreakdown?: PriceBreakdownItem[];
  /** Total before taxes for reservation variant */
  total?: string;
}

// Star/sparkle icon SVG (from Figma imgContainer)
const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1367_4497)">
      <path d="M12.6667 6L11.8333 4.16667L10 3.33333L11.8333 2.5L12.6667 0.666667L13.5 2.5L15.3333 3.33333L13.5 4.16667L12.6667 6V6M12.6667 15.3333L11.8333 13.5L10 12.6667L11.8333 11.8333L12.6667 10L13.5 11.8333L15.3333 12.6667L13.5 13.5L12.6667 15.3333V15.3333M6 13.3333L4.33333 9.66667L0.666667 8L4.33333 6.33333L6 2.66667L7.66667 6.33333L11.3333 8L7.66667 9.66667L6 13.3333V13.3333M6 10.1L6.66667 8.66667L8.1 8L6.66667 7.33333L6 5.9L5.33333 7.33333L3.9 8L5.33333 8.66667L6 10.1V10.1M6 8V8V8V8V8V8V8V8V8V8" fill="white"/>
    </g>
    <defs>
      <clipPath id="clip0_1367_4497">
        <rect width="16" height="16" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

// Heart icon SVG (from Figma imgContainer1)
const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1367_4506)">
      <path d="M8 14L7.03333 13.1333C5.91111 12.1222 4.98333 11.25 4.25 10.5167C3.51667 9.78333 2.93333 9.125 2.5 8.54167C2.06667 7.95833 1.76389 7.42222 1.59167 6.93333C1.41944 6.44444 1.33333 5.94444 1.33333 5.43333C1.33333 4.38889 1.68333 3.51667 2.38333 2.81667C3.08333 2.11667 3.95556 1.76667 5 1.76667C5.57778 1.76667 6.12778 1.88889 6.65 2.13333C7.17222 2.37778 7.62222 2.72222 8 3.16667C8.37778 2.72222 8.82778 2.37778 9.35 2.13333C9.87222 1.88889 10.4222 1.76667 11 1.76667C12.0444 1.76667 12.9167 2.11667 13.6167 2.81667C14.3167 3.51667 14.6667 4.38889 14.6667 5.43333C14.6667 5.94444 14.5806 6.44444 14.4083 6.93333C14.2361 7.42222 13.9333 7.95833 13.5 8.54167C13.0667 9.125 12.4833 9.78333 11.75 10.5167C11.0167 11.25 10.0889 12.1222 8.96667 13.1333L8 14V14M8 12.2C9.06667 11.2444 9.94444 10.425 10.6333 9.74167C11.3222 9.05833 11.8667 8.46389 12.2667 7.95833C12.6667 7.45278 12.9444 7.00278 13.1 6.60833C13.2556 6.21389 13.3333 5.82222 13.3333 5.43333C13.3333 4.76667 13.1111 4.21111 12.6667 3.76667C12.2222 3.32222 11.6667 3.1 11 3.1C10.4778 3.1 9.99444 3.24722 9.55 3.54167C9.10556 3.83611 8.8 4.21111 8.63333 4.66667V4.66667H7.36667V4.66667C7.2 4.21111 6.89444 3.83611 6.45 3.54167C6.00556 3.24722 5.52222 3.1 5 3.1C4.33333 3.1 3.77778 3.32222 3.33333 3.76667C2.88889 4.21111 2.66667 4.76667 2.66667 5.43333C2.66667 5.82222 2.74444 6.21389 2.9 6.60833C3.05556 7.00278 3.33333 7.45278 3.73333 7.95833C4.13333 8.46389 4.67778 9.05833 5.36667 9.74167C6.05556 10.425 6.93333 11.2444 8 12.2V12.2M8 7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65V7.65" fill="#222222"/>
    </g>
    <defs>
      <clipPath id="clip0_1367_4506">
        <rect width="16" height="16" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

// Star icon SVG (from Figma)
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1357_4314)">
      <path d="M3.39792 12.25L4.34583 8.15208L1.16667 5.39583L5.36667 5.03125L7 1.16667L8.63333 5.03125L12.8333 5.39583L9.65417 8.15208L10.6021 12.25L7 10.0771L3.39792 12.25V12.25" fill="#222222"/>
    </g>
    <defs>
      <clipPath id="clip0_1357_4314">
        <rect width="14" height="14" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = "listing", image, title, location, rating, price, originalPrice, onFavorite, className, children, label, description, buttonText, onButtonClick, badgeText, checkIn, checkOut, guests, priceBreakdown, total, ...rest },
  ref,
) {
  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Article variant - image top, heart icon, text below
  if (variant === "article") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
          <button className="ds-card__heart" aria-label="Save" onClick={onFavorite}>
            <HeartIcon />
          </button>
        </div>
        <div className="ds-card__content">
          {title && <h3 className="ds-card__title">{title}</h3>}
          {children}
        </div>
      </div>
    );
  }

  // Guide variant - horizontal layout with label, title, button
  if (variant === "guide") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
        </div>
        <div className="ds-card__content">
          {label && <span className="ds-card__label">{label}</span>}
          {title && <h3 className="ds-card__title">{title}</h3>}
          {buttonText && (
            <button className="ds-card__button" onClick={onButtonClick}>
              {buttonText}
            </button>
          )}
          {children}
        </div>
      </div>
    );
  }

  // Hero variant - full-width banner with gradient
  if (variant === "hero") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__gradient"></div>
        <div className="ds-card__content">
          {badgeText && (
            <div className="ds-card__badge">
              <span>{badgeText}</span>
            </div>
          )}
          {title && <h1 className="ds-card__title ds-card__title--hero">{title}</h1>}
          {description && <p className="ds-card__description">{description}</p>}
          {buttonText && (
            <button className="ds-card__button ds-card__button--primary" onClick={onButtonClick}>
              {buttonText}
            </button>
          )}
          {children}
        </div>
      </div>
    );
  }

  // Promo variant - split layout: image left, content middle, button right
  if (variant === "promo") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
        </div>
        <div className="ds-card__content">
          <div className="ds-card__text-content">
            {label && <span className="ds-card__label">{label}</span>}
            {title && <h2 className="ds-card__title">{title}</h2>}
            {description && <p className="ds-card__description">{description}</p>}
          </div>
          {buttonText && (
            <button className="ds-card__button" onClick={onButtonClick}>
              {buttonText}
            </button>
          )}
          {children}
        </div>
      </div>
    );
  }

  // Reservation variant - booking summary card
  if (variant === "reservation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        {/* Price header */}
        <div className="ds-card__price-header">
          {originalPrice && (
            <div className="ds-card__original-price">
              <span>{originalPrice}</span>
              <div className="ds-card__strikethrough"></div>
            </div>
          )}
          {price && (
            <div className="ds-card__current-price">
              <span className="ds-card__price-amount">{price}</span>
              <span className="ds-card__price-unit">night</span>
            </div>
          )}
          {rating && (
            <div className="ds-card__rating">
              <StarIcon />
              <span>{rating}</span>
            </div>
          )}
        </div>

        {/* Date and guests boxes */}
        <div className="ds-card__booking-info">
          <div className="ds-card__date-row">
            <div className="ds-card__date-box">
              <span className="ds-card__date-label">CHECK-IN</span>
              <span className="ds-card__date-value">{checkIn}</span>
            </div>
            <div className="ds-card__date-box">
              <span className="ds-card__date-label">CHECKOUT</span>
              <span className="ds-card__date-value">{checkOut}</span>
            </div>
          </div>
          <div className="ds-card__guests-box">
            <span className="ds-card__date-label">GUESTS</span>
            <span className="ds-card__date-value">{guests}</span>
          </div>
        </div>

        {/* Reserve button */}
        <button className="ds-card__reserve-button" onClick={onButtonClick}>
          Reserve
        </button>

        {/* Notice text */}
        <p className="ds-card__notice">You won't be charged yet</p>

        {/* Price breakdown */}
        {priceBreakdown && (
          <div className="ds-card__price-breakdown">
            {priceBreakdown.map((item, index) => (
              <div key={index} className="ds-card__price-row">
                <span className={`ds-card__price-label ${item.discount ? 'ds-card__price-label--discount' : ''}`}>
                  {item.label}
                </span>
                <span className={`ds-card__price-amount ${item.discount ? 'ds-card__price-amount--discount' : ''}`}>
                  {item.amount}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Divider */}
        <div className="ds-card__divider"></div>

        {/* Total */}
        {total && (
          <div className="ds-card__total">
            <span className="ds-card__total-label">Total before taxes</span>
            <span className="ds-card__total-amount">{total}</span>
          </div>
        )}

        {children}
      </div>
    );
  }

  // Existing variants...

  if (variant === "listing") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
          <button className="ds-card__heart" aria-label="Save" onClick={onFavorite}>
            <HeartIcon />
          </button>
        </div>
        <div className="ds-card__content">
          <div className="ds-card__header">
            <h3 className="ds-card__title">{title}</h3>
            {rating && (
              <div className="ds-card__rating">
                <StarIcon />
                <span>{rating}</span>
              </div>
            )}
          </div>
          {location && <p className="ds-card__location">{location}</p>}
          {price && (
            <div className="ds-card__price">
              <span className="ds-card__price-value">{price}</span>
              <span className="ds-card__price-label">night</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === "stay") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
          <button className="ds-card__heart" aria-label="Save" onClick={onFavorite}>
            <HeartIcon />
          </button>
        </div>
        <div className="ds-card__content">
          <div className="ds-card__header">
            <h3 className="ds-card__title">{title}</h3>
            {rating && (
              <div className="ds-card__rating">
                <StarIcon />
                <span>{rating}</span>
              </div>
            )}
          </div>
          {price && (
            <div className="ds-card__price">
              {originalPrice && <span className="ds-card__price-original">{originalPrice}</span>}
              <span className="ds-card__price-value">{price}</span>
              <span className="ds-card__price-label">per night</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === "content") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__image">
          {image && <img src={image} alt={title} className="ds-card__img" />}
        </div>
        <div className="ds-card__overlay">
          {title && <h3 className="ds-card__title ds-card__title--overlay">{title}</h3>}
        </div>
      </div>
    );
  }

  // text variant - Article card style with image and text below
  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      <div className="ds-card__image">
        {image && <img src={image} alt={title} className="ds-card__img" />}
        <button className="ds-card__heart" aria-label="Save" onClick={onFavorite}>
          <HeartIcon />
        </button>
      </div>
      <div className="ds-card__content">
        {children}
      </div>
    </div>
  );
});

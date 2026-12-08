import "./ReviewCard.css";

// Star Icon Component
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.39792 12.25L4.34583 8.15208L1.16667 5.39583L5.36667 5.03125L7 1.16667L8.63333 5.03125L12.8333 5.39583L9.65417 8.15208L10.6021 12.25L7 10.0771L3.39792 12.25V12.25" fill="currentColor"/>
  </svg>
);

export interface ReviewCardProps {
  avatarUrl?: string;
  name: string;
  date: string;
  rating: number;
  reviewText: string;
  className?: string;
}

/**
 * Review card component displaying user review with avatar, name, date, star rating, and review text.
 */
export function ReviewCard({
  avatarUrl,
  name,
  date,
  rating,
  reviewText,
  className,
}: ReviewCardProps) {
  const classes = ["ds-review-card", className].filter(Boolean).join(" ");

  return (
    <article className={classes} data-testid="ds-review-card">
      <div className="ds-review-card__header">
        <div className="ds-review-card__author">
          <div className="ds-review-card__avatar">
            {avatarUrl && <img src={avatarUrl} alt={`${name}'s avatar`} />}
          </div>
          <div className="ds-review-card__info">
            <h3 className="ds-review-card__name">{name}</h3>
            <p className="ds-review-card__date">{date}</p>
          </div>
        </div>
        <div className="ds-review-card__rating" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="ds-review-card__star">
              <StarIcon />
            </span>
          ))}
        </div>
      </div>
      <p className="ds-review-card__text">{reviewText}</p>
    </article>
  );
}

export default ReviewCard;

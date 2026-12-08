import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./ReviewScale.css";

export interface ReviewScaleCategory {
  name: string;
  score: string;
}

export interface ReviewScaleProps extends HTMLAttributes<HTMLDivElement> {
  /** Overall rating number */
  rating?: string;
  /** Description text below rating */
  description?: string;
  /** Category scores (2x2 grid) */
  categories?: ReviewScaleCategory[];
}

/**
 * ReviewScale component displaying overall rating and category scores.
 * Horizontal layout: large rating on left, 2x2 category grid on right.
 */
export const ReviewScale = forwardRef<HTMLDivElement, ReviewScaleProps>(function ReviewScale(
  { rating = "4.9", description, categories = [], className, ...rest },
  ref,
) {
  const classes = ["ds-review-scale", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-review-scale" {...rest}>
      {/* Left side: Rating and description */}
      <div className="ds-review-scale__left">
        <div className="ds-review-scale__rating">{rating}</div>
        {description && <p className="ds-review-scale__description">{description}</p>}
      </div>

      {/* Right side: 2x2 category grid */}
      <div className="ds-review-scale__categories">
        {categories.map((category) => (
          <div key={category.name} className="ds-review-scale__category-row">
            <span className="ds-review-scale__category-name">{category.name}</span>
            <span className="ds-review-scale__category-score">{category.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ReviewScale;

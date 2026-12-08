import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Amenities.css";

export interface AmenityItem {
  icon: string;
  label: string;
}

export interface AmenitiesProps extends HTMLAttributes<HTMLDivElement> {
  /** Section title */
  title?: string;
  /** Amenity items with icon name and label */
  items?: AmenityItem[];
}

/**
 * Amenities component displaying property amenities in a 2-column grid.
 * Uses Material Symbols for icons.
 */
export const Amenities = forwardRef<HTMLDivElement, AmenitiesProps>(function Amenities(
  { title = "What this place offers", items = [], className, ...rest },
  ref,
) {
  const classes = ["ds-amenities", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-amenities" {...rest}>
      <h2 className="ds-amenities__title">{title}</h2>
      <div className="ds-amenities__grid">
        {items.map((item) => (
          <div key={item.label} className="ds-amenities__item">
            <span className="ds-amenities__icon">{item.icon}</span>
            <span className="ds-amenities__label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Amenities;

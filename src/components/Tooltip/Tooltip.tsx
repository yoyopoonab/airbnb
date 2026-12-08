import type { ReactNode } from "react";
import "./Tooltip.css";

export interface TooltipItem {
  label: string;
  onClick?: () => void;
}

export interface TooltipProps {
  /** Menu items to display */
  items?: TooltipItem[];
  /** Additional CSS class */
  className?: string;
}

const defaultItems: TooltipItem[] = [
  { label: "Traveler's Stories" },
  { label: "Travel Stories" },
  { label: "Travel Games" },
];

// Figma SVG (Union) for tooltip container with arrow
const TooltipSVG = () => (
  <svg
    className="ds-tooltip__svg"
    width="178"
    height="135"
    viewBox="0 0 178 135"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    aria-hidden
  >
    <use xlinkHref="#stroke0_1335_6216" fill="white" />
    <mask id="stroke1_1335_6216" fill="white">
      <use xlinkHref="#stroke0_1335_6216" />
    </mask>
    <path
      d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H162C170.837 8.55778 178 15.7212 178 24.5578V118.558C178 127.394 170.837 134.558 162 134.558H16C7.16344 134.558 0 127.394 0 118.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z"
      strokeWidth="2"
      stroke="#D3D3D3"
      mask="url(#stroke1_1335_6216)"
    />
    <defs>
      <path
        id="stroke0_1335_6216"
        d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V118.558C0 127.394 7.16344 134.558 16 134.558H162C170.837 134.558 178 127.394 178 118.558V24.5578C178 15.7212 170.837 8.55778 162 8.55778H58.6603L50.7206 0.306625Z"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </defs>
  </svg>
);

/** Tooltip component showing a dropdown menu with items */
export function Tooltip({ items = defaultItems, className }: TooltipProps) {
  const classes = ["ds-tooltip", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-tooltip">
      <TooltipSVG />
      <ul className="ds-tooltip__list" role="menu">
        {items.map((item, index) => (
          <li
            key={index}
            className="ds-tooltip__item"
            role="menuitem"
            onClick={item.onClick}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tooltip;

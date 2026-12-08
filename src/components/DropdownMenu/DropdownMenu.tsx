import { forwardRef } from "react";
import type { ReactNode } from "react";
import "./DropdownMenu.css";

export interface DropdownMenuItem {
  value: string;
  label: string;
  icon?: ReactNode;
  selected?: boolean;
}

export interface DropdownMenuProps {
  items: DropdownMenuItem[];
  selectedIndex?: number;
  onItemClick?: (value: string, index: number) => void;
  className?: string;
}

/**
 * A dropdown menu list that appears when a Dropdown is clicked.
 * Shows selectable options with icons and checkmarks.
 */
export const DropdownMenu = forwardRef<HTMLUListElement, DropdownMenuProps>(function DropdownMenu(
  { items, selectedIndex, onItemClick, className },
  ref,
) {
  const classes = ["ds-dropdown-menu", className].filter(Boolean).join(" ");

  return (
    <ul ref={ref} className={classes} role="menu" data-testid="ds-dropdown-menu">
      {items.map((item, index) => {
        const isSelected = selectedIndex !== undefined ? selectedIndex === index : item.selected;

        return (
          <li
            key={item.value}
            className={`ds-dropdown-menu__item ${isSelected ? "ds-dropdown-menu__item--selected" : ""}`}
            role="menuitem"
            aria-selected={isSelected}
            onClick={() => onItemClick?.(item.value, index)}
          >
            {item.icon && <div className="ds-dropdown-menu__icon">{item.icon}</div>}
            <span className="ds-dropdown-menu__text">{item.label}</span>
            {isSelected && (
              <svg className="ds-dropdown-menu__check" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.7C20.69 7.31 20.69 6.69 20.3 6.3C19.91 5.91 19.29 5.91 18.9 6.3L9 16.2Z" fill="currentColor" />
              </svg>
            )}
          </li>
        );
      })}
    </ul>
  );
});

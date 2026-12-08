import { useState } from "react";
import type { ReactNode } from "react";
import "./CategoryTabs.css";

// Icon Components from Figma
const AllStayIcon = () => (
  <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.33337 10.6667H3.33337V6.66667H7.33337V10.6667H9.33337V4.66667L5.33337 1.66667L1.33337 4.66667V10.6667V10.6667M4.07696e-05 12V4L5.33337 0L10.6667 4V12H6.00004V8H4.66671V12H4.07696e-05V12M5.33337 6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667" fill="currentColor"/>
  </svg>
);

const HotelIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 12V3.33333L8.66667 0V6H9.33333C9.33333 5.63333 9.46389 5.31944 9.725 5.05833C9.98611 4.79722 10.3 4.66667 10.6667 4.66667C11.0333 4.66667 11.3472 4.79722 11.6083 5.05833C11.8694 5.31944 12 5.63333 12 6V12H0V12M1.33333 10.6667H2.66667V10.6667H4V6H7.33333V4.66667V4.66667V1.93333L1.33333 4.25V10.6667V10.6667M5.33333 10.6667H7.33333V8.66667H8.66667V10.6667H10.6667V7.33333H5.33333V10.6667V10.6667M2.66667 4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667M8 10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667M8 10.3333V10.3333V10.3333V10.3333V10.3333V10.3333" fill="currentColor"/>
  </svg>
);

const VillasIcon = () => (
  <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.33337 12H11.3334V10.6667H3.33337V12V12M3.33337 9.33337H11.3334V8.00004H3.33337V9.33337V9.33337M3.33337 6.66671H11.3334V6.06671L10.3667 5.33337H4.30004L3.33337 6.06671V6.66671V6.66671M6.03337 4.00004H8.63337L7.33337 3.01671L6.03337 4.00004V4.00004M2.00004 13.3334V7.08337L0.800041 8.00004L4.071e-05 6.93337L2.00004 5.40004V3.33337H3.33337V4.38337L7.33337 1.33337L14.6667 6.93337L13.8667 7.98337L12.6667 7.08337V13.3334H2.00004V13.3334M2.00004 2.66671C2.00004 2.11115 2.19449 1.63893 2.58337 1.25004C2.97226 0.861152 3.44448 0.666707 4.00004 0.666707C4.18893 0.666707 4.34726 0.602818 4.47504 0.475041C4.60282 0.347263 4.66671 0.18893 4.66671 4.071e-05H6.00004C6.00004 0.555596 5.8056 1.02782 5.41671 1.41671C5.02782 1.8056 4.5556 2.00004 4.00004 2.00004C3.81115 2.00004 3.65282 2.06393 3.52504 2.19171C3.39726 2.31949 3.33337 2.47782 3.33337 2.66671H2.00004V2.66671" fill="currentColor"/>
  </svg>
);

const ServicesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 2C8.2 2 8.4 2.1 8.5 2.3L9 3.5H11C11.3 3.5 11.5 3.7 11.5 4V5C11.5 5.3 11.3 5.5 11 5.5H10.8L11.2 7.5C11.3 7.8 11.1 8.1 10.8 8.2L5.2 8.2C4.9 8.1 4.7 7.8 4.8 7.5L5.2 5.5H5C4.7 5.5 4.5 5.3 4.5 5V4C4.5 3.7 4.7 3.5 5 3.5H7L7.5 2.3C7.6 2.1 7.8 2 8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M4 8.5H12L12.5 11C12.6 11.3 12.4 11.5 12.1 11.5H3.9C3.6 11.5 3.4 11.3 3.5 11L4 8.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M3 12H13V13C13 13.3 12.8 13.5 12.5 13.5H3.5C3.2 13.5 3 13.3 3 13V12Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

const ExperiencesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M8 4L9.5 7.5L8 11L6.5 7.5L8 4Z" fill="currentColor"/>
    <path d="M8 4L9.5 7.5L8 11" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
    <path d="M8 4L6.5 7.5L8 11" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

export interface CategoryTab {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface CategoryTabsProps {
  tabs?: CategoryTab[];
  selectedTab?: string | null;
  onTabChange?: (tabId: string | null) => void;
  className?: string;
}

const defaultTabs: CategoryTab[] = [
  { id: "all-stays", label: "All Stays", icon: <AllStayIcon /> },
  { id: "hotels", label: "Hotels", icon: <HotelIcon /> },
  { id: "villas", label: "Villas", icon: <VillasIcon /> },
  { id: "services", label: "Services", icon: <ServicesIcon /> },
  { id: "experiences", label: "Experiences", icon: <ExperiencesIcon /> },
];

/**
 * CategoryTabs component for filtering categories.
 * Shows horizontal tabs with icons and labels.
 * Supports a "no selection" state where no tab has an underline.
 */
export function CategoryTabs({
  tabs = defaultTabs,
  selectedTab: controlledSelectedTab,
  onTabChange,
  className,
}: CategoryTabsProps) {
  const [internalSelectedTab, setInternalSelectedTab] = useState<string | null>(null);
  const selectedTab = controlledSelectedTab ?? internalSelectedTab;

  const classes = ["ds-category-tabs", className].filter(Boolean).join(" ");

  const handleTabClick = (tabId: string) => {
    const newSelectedTab = selectedTab === tabId ? null : tabId;
    if (controlledSelectedTab === undefined) {
      setInternalSelectedTab(newSelectedTab);
    }
    onTabChange?.(newSelectedTab);
  };

  return (
    <div className={classes} role="tablist" data-testid="ds-category-tabs">
      {tabs.map((tab) => {
        const isSelected = selectedTab === tab.id;
        const tabClasses = [
          "ds-category-tabs__tab",
          isSelected && "ds-category-tabs__tab--selected",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={tab.id}
            className={tabClasses}
            role="tab"
            aria-selected={isSelected}
            onClick={() => handleTabClick(tab.id)}
          >
            <span className="ds-category-tabs__icon">{tab.icon}</span>
            <span className="ds-category-tabs__label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default CategoryTabs;

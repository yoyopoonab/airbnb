import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { CategoryTabs } from "./CategoryTabs";
import type { CategoryTab } from "./CategoryTabs";

// Import default tabs from component to keep icons in sync
const defaultTabs: CategoryTab[] = [
  {
    id: "all-stays",
    label: "All Stays",
    icon: (
      <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.33337 10.6667H3.33337V6.66667H7.33337V10.6667H9.33337V4.66667L5.33337 1.66667L1.33337 4.66667V10.6667V10.6667M4.07696e-05 12V4L5.33337 0L10.6667 4V12H6.00004V8H4.66671V12H4.07696e-05V12M5.33337 6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667V6.16667" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: "hotels",
    label: "Hotels",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 12V3.33333L8.66667 0V6H9.33333C9.33333 5.63333 9.46389 5.31944 9.725 5.05833C9.98611 4.79722 10.3 4.66667 10.6667 4.66667C11.0333 4.66667 11.3472 4.79722 11.6083 5.05833C11.8694 5.31944 12 5.63333 12 6V12H0V12M1.33333 10.6667H2.66667V10.6667H4V6H7.33333V4.66667V4.66667V1.93333L1.33333 4.25V10.6667V10.6667M5.33333 10.6667H7.33333V8.66667H8.66667V10.6667H10.6667V7.33333H5.33333V10.6667V10.6667M2.66667 4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667V4.66667M8 10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667V10.6667M8 10.3333V10.3333V10.3333V10.3333V10.3333V10.3333" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: "villas",
    label: "Villas",
    icon: (
      <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.33337 12H11.3334V10.6667H3.33337V12V12M3.33337 9.33337H11.3334V8.00004H3.33337V9.33337V9.33337M3.33337 6.66671H11.3334V6.06671L10.3667 5.33337H4.30004L3.33337 6.06671V6.66671V6.66671M6.03337 4.00004H8.63337L7.33337 3.01671L6.03337 4.00004V4.00004M2.00004 13.3334V7.08337L0.800041 8.00004L4.071e-05 6.93337L2.00004 5.40004V3.33337H3.33337V4.38337L7.33337 1.33337L14.6667 6.93337L13.8667 7.98337L12.6667 7.08337V13.3334H2.00004V13.3334M2.00004 2.66671C2.00004 2.11115 2.19449 1.63893 2.58337 1.25004C2.97226 0.861152 3.44448 0.666707 4.00004 0.666707C4.18893 0.666707 4.34726 0.602818 4.47504 0.475041C4.60282 0.347263 4.66671 0.18893 4.66671 4.071e-05H6.00004C6.00004 0.555596 5.8056 1.02782 5.41671 1.41671C5.02782 1.8056 4.5556 2.00004 4.00004 2.00004C3.81115 2.00004 3.65282 2.06393 3.52504 2.19171C3.39726 2.31949 3.33337 2.47782 3.33337 2.66671H2.00004V2.66671" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: "services",
    label: "Services",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C12.55 2 13 2.45 13 3V4.07C14.24 4.23 15.27 5.11 15.61 6.28L16.54 5.8C17.03 5.55 17.63 5.75 17.88 6.24L18.36 7.16C18.61 7.65 18.42 8.26 17.93 8.51L17 8.99C17.16 10.22 16.28 11.25 15.11 11.59L15.59 12.52C15.84 13.01 15.65 13.62 15.16 13.87L14.23 14.34C13.74 14.6 13.14 14.4 12.88 13.91L12.41 12.99C11.17 13.15 10.14 12.27 9.8 11.1L8.87 11.58C8.38 11.83 7.78 11.63 7.52 11.14L7.05 10.22C6.8 9.73 6.99 9.12 7.48 8.87L8.41 8.39C8.25 7.16 9.12 6.13 10.29 5.78L9.82 4.86C9.56 4.37 9.76 3.76 10.25 3.51L11.18 3.03C11.67 2.78 12.27 2.98 12.52 3.47L13 4.39C13 3.45 12.55 3 12 3C11.45 3 11 3.45 11 4C11 4.55 11.45 5 12 5C12.55 5 13 4.55 13 4V3C13 2.45 12.55 2 12 2Z" fill="currentColor"/>
        <path d="M5 16H19V18H5V16Z" fill="currentColor"/>
        <path d="M7 19H17V21H7V19Z" fill="currentColor"/>
      </svg>
    ),
  },
  {
    id: "experiences",
    label: "Experiences",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill="currentColor"/>
        <path d="M10 8L16 12L10 16V8Z" fill="currentColor"/>
      </svg>
    ),
  },
];

const meta = {
  title: "Components/CategoryTabs",
  component: CategoryTabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1333-5350",
    },
  },
  args: {
    tabs: defaultTabs,
    selectedTab: null,
  },
  argTypes: {
    selectedTab: {
      control: "select",
      options: [null, ...defaultTabs.map((tab) => tab.id)],
      description: "Selected tab ID (null = no selection)",
      mapping: {
        null: null,
        "all-stays": "all-stays",
        hotels: "hotels",
        villas: "villas",
        services: "services",
        experiences: "experiences",
      },
    },
  },
} satisfies Meta<typeof CategoryTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** No tab selected (default state) */
export const NoSelection: Story = {
  args: {
    selectedTab: null,
  },
  play: async () => {},
};

/** All Stays tab selected */
export const AllStaysSelected: Story = {
  args: {
    selectedTab: "all-stays",
  },
  play: async () => {},
};

/** Hotels tab selected */
export const HotelsSelected: Story = {
  args: {
    selectedTab: "hotels",
  },
  play: async () => {},
};

/** Villas tab selected */
export const VillasSelected: Story = {
  args: {
    selectedTab: "villas",
  },
  play: async () => {},
};

/** Services tab selected */
export const ServicesSelected: Story = {
  args: {
    selectedTab: "services",
  },
  play: async () => {},
};

/** Experiences tab selected */
export const ExperiencesSelected: Story = {
  args: {
    selectedTab: "experiences",
  },
  play: async () => {},
};

/** Interactive tabs - click to select/deselect */
export const Interactive: Story = {
  args: {
    selectedTab: null,
  },
  play: async () => {},
};

/** All states matrix */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>No Selection</span>
        <CategoryTabs tabs={defaultTabs} selectedTab={null} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>All Stays Selected</span>
        <CategoryTabs tabs={defaultTabs} selectedTab="all-stays" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Hotels Selected</span>
        <CategoryTabs tabs={defaultTabs} selectedTab="hotels" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Villas Selected</span>
        <CategoryTabs tabs={defaultTabs} selectedTab="villas" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Services Selected</span>
        <CategoryTabs tabs={defaultTabs} selectedTab="services" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Experiences Selected</span>
        <CategoryTabs tabs={defaultTabs} selectedTab="experiences" />
      </div>
    </div>
  ),
};

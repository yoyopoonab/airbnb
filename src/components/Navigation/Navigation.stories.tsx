import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import {
  NavigationHeader,
  SearchPillCompact,
  SearchPillExpanded,
  InteractiveNavigationHeader
} from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: NavigationHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2441",
    },
  },
  args: {
    hasNotification: false,
    isExpanded: false,
    isLoggedIn: true,
  },
  argTypes: {
    isLoggedIn: {
      control: "boolean",
      description: "Show logged-in or pre-login state",
    },
    hasNotification: {
      control: "boolean",
      description: "Show notification badge on user menu",
    },
    isExpanded: {
      control: "boolean",
      description: "Show expanded search bar",
    },
    // Hide callback props from controls
    onSearchClick: { table: { disable: true } },
    onHostClick: { table: { disable: true } },
    onGlobeClick: { table: { disable: true } },
    onUserMenuClick: { table: { disable: true } },
    onSignInClick: { table: { disable: true } },
    logo: { table: { disable: true } },
  },
} satisfies Meta<typeof NavigationHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default navigation header with compact search (logged-in) */
export const Default: Story = {
  args: {
    hasNotification: false,
    isExpanded: false,
    isLoggedIn: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-search-pill-compact")).toBeInTheDocument();
  },
};

/** Pre-login navigation header */
export const PreLogin: Story = {
  args: {
    isLoggedIn: false,
  },
};

/** Pre-login navigation - Default state (plain text) */
export const PreLoginDefault: Story = {
  args: {
    isLoggedIn: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Pre-login navigation with plain text links (default state)",
      },
    },
  },
};

/** Pre-login navigation - Hover state (light pill #D3D3D3) */
export const PreLoginHover: Story = {
  render: () => (
    <div style={{ padding: 16, backgroundColor: "#f7f7f7" }}>
      <NavigationHeader isLoggedIn={false} />
      <div style={{ marginTop: 16, padding: 16, backgroundColor: "white", borderRadius: 8 }}>
        <p style={{ fontSize: 14, fontWeight: 590, marginBottom: 8 }}>Hover State Preview</p>
        <p style={{ fontSize: 12, color: "#717171" }}>
          Hover over the navigation links to see the light pill style (#D3D3D3 background)
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Pre-login navigation with light pill hover state (#D3D3D3)",
      },
    },
  },
};

/** Pre-login navigation - Pressed state (darker pill #B0B0B0) */
export const PreLoginPressed: Story = {
  render: () => (
    <div style={{ padding: 16, backgroundColor: "#f7f7f7" }}>
      <NavigationHeader isLoggedIn={false} />
      <div style={{ marginTop: 16, padding: 16, backgroundColor: "white", borderRadius: 8 }}>
        <p style={{ fontSize: 14, fontWeight: 590, marginBottom: 8 }}>Pressed State Preview</p>
        <p style={{ fontSize: 12, color: "#717171" }}>
          Click and hold on the navigation links to see the darker pill style (#B0B0B0 background)
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Pre-login navigation with darker pill pressed state (#B0B0B0)",
      },
    },
  },
};

/** Navigation header with notification badge */
export const WithNotification: Story = {
  args: {
    hasNotification: true,
    isExpanded: false,
  },
};

/** Navigation header with expanded search */
export const ExpandedSearch: Story = {
  args: {
    hasNotification: false,
    isExpanded: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
    await expect(canvas.getByTestId("ds-search-pill-expanded")).toBeInTheDocument();
  },
};

/** Standalone compact search pill */
export const CompactSearchPill: StoryObj<typeof SearchPillCompact> = {
  render: () => <SearchPillCompact />,
  parameters: {
    layout: "centered",
  },
};

/** Standalone expanded search pill */
export const ExpandedSearchPill: StoryObj<typeof SearchPillExpanded> = {
  render: () => <SearchPillExpanded />,
  parameters: {
    layout: "centered",
  },
};

/** Interactive navigation header with toggle */
export const Interactive: Story = {
  render: () => <InteractiveNavigationHeader />,
  parameters: {
    layout: "fullscreen",
  },
};

/** Pre-login navigation with tooltip dropdowns */
export const PreLoginWithTooltips: Story = {
  render: () => (
    <div style={{ padding: 16, backgroundColor: "#f7f7f7" }}>
      <NavigationHeader isLoggedIn={false} />
      <div style={{ marginTop: 16, padding: 16, backgroundColor: "white", borderRadius: 8 }}>
        <p style={{ fontSize: 14, fontWeight: 590, marginBottom: 8 }}>Tooltip Dropdowns</p>
        <p style={{ fontSize: 12, color: "#717171", marginBottom: 12 }}>
          Hover over the navigation links to see tooltip dropdowns appear with smooth slide-down animation.
        </p>
        <ul style={{ fontSize: 12, color: "#717171", paddingLeft: 16, margin: 0 }}>
          <li><strong>Discover:</strong> Travelers' stories, Travel stories, Travel games</li>
          <li><strong>Review:</strong> Write a review, My reviews, Review guidelines</li>
          <li><strong>Plan with AI:</strong> Trip planner, Recommendations, Suggestions</li>
          <li><strong>Featured Stay:</strong> Top picks, Editor's choice, Guest favorites</li>
        </ul>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Pre-login navigation with tooltip dropdowns on hover. Each nav link shows a tooltip menu with relevant items.",
      },
    },
  },
};

/** All navigation variants */
export const AllVariants: Story = {
  parameters: {
    controls: { disable: true },
    layout: "fullscreen",
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 16, backgroundColor: "#f7f7f7" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Default (Compact Search)</span>
        <NavigationHeader hasNotification={false} isExpanded={false} isLoggedIn={true} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Pre-Login</span>
        <NavigationHeader isLoggedIn={false} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>With Notification</span>
        <NavigationHeader hasNotification={true} isExpanded={false} isLoggedIn={true} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Expanded Search</span>
        <NavigationHeader hasNotification={false} isExpanded={true} isLoggedIn={true} />
      </div>
    </div>
  ),
};

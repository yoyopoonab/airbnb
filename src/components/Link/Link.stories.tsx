import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=238-2309",
    },
  },
  args: { href: "#" },
  argTypes: {
    variant: { control: "inline-radio", options: ["subtle", "legal"] },
    hasIcon: { control: "boolean" },
    external: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default state — no borders (Figma left column) */
export const Default: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Link href="#" variant="subtle">
        Cleaning fee
      </Link>
      <Link href="#" variant="subtle" hasIcon>
        Show more
      </Link>
      <Link href="#" variant="subtle" style={{ textDecoration: "underline" }}>
        Show
      </Link>
      <Link href="#" variant="legal">
        Terms of Service
      </Link>
    </div>
  ),
  play: async () => {},
};

/** Focus state — border appears on ALL links (Figma right column). All links show focus ring simultaneously. */
export const Focus: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
      <Link href="#" variant="subtle" data-focused="true">
        Cleaning fee
      </Link>
      <Link href="#" variant="subtle" hasIcon data-focused="true">
        Show more
      </Link>
      <Link href="#" variant="subtle" style={{ textDecoration: "underline" }} data-focused="true">
        Show
      </Link>
      <Link href="#" variant="legal" data-focused="true">
        Terms of Service
      </Link>
    </div>
  ),
  play: async () => {},
};

/** External links — open in new tab with external icon */
export const External: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Link href="https://example.com" variant="subtle" external>
        Visit example
      </Link>
      <Link href="https://example.com" variant="legal" external>
        Terms of Service
      </Link>
    </div>
  ),
  play: async () => {},
};

/** Full matrix: Left column (Default) vs Right column (Focus) — matches Figma layout */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 48 }}>
      {/* Left column: Default state (no borders) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Link variant="subtle">Cleaning fee</Link>
        <Link variant="subtle" hasIcon>Show more</Link>
        <Link variant="subtle" style={{ textDecoration: "underline" }}>Show</Link>
        <Link variant="legal">Terms of Service</Link>
      </div>
      {/* Right column: Focus state (with borders) - use tabIndex to force focus */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Link variant="subtle" tabIndex={0} style={{ borderColor: "var(--color-text)" }}>Cleaning fee</Link>
        <Link variant="subtle" hasIcon tabIndex={0} style={{ borderColor: "var(--color-text)" }}>Show more</Link>
        <Link variant="subtle" tabIndex={0} style={{ textDecoration: "underline", borderColor: "var(--color-text)" }}>Show</Link>
        <Link variant="legal" tabIndex={0} style={{ borderColor: "var(--color-info)" }}>Terms of Service</Link>
      </div>
    </div>
  ),
  play: async () => {},
};

/** Pill Link - Default state */
export const PillDefault: Story = {
  args: { variant: "pill", children: "Read now" },
  play: async () => {},
};

/** Pill Link - Hover state */
export const PillHover: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <a className="ds-link ds-link--pill ds-link--hover-state" href="#">
      Read now
    </a>
  ),
  play: async () => {},
};

/** Pill Link - Pressed state */
export const PillPressed: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <a className="ds-link ds-link--pill ds-link--pressed-state" href="#">
      Read now
    </a>
  ),
  play: async () => {},
};

/** Pill Link - Focus state */
export const PillFocus: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <a className="ds-link ds-link--pill ds-link--focus-state" href="#">
      Read now
    </a>
  ),
  play: async () => {},
};

/** All Pill states shown together */
export const PillAllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, padding: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <a className="ds-link ds-link--pill" href="#">Read now</a>
        <span style={{ fontSize: 11, color: "#717171" }}>Default</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <a className="ds-link ds-link--pill ds-link--hover-state" href="#">Read now</a>
        <span style={{ fontSize: 11, color: "#717171" }}>Hover</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <a className="ds-link ds-link--pill ds-link--pressed-state" href="#">Read now</a>
        <span style={{ fontSize: 11, color: "#717171" }}>Pressed</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
        <a className="ds-link ds-link--pill ds-link--focus-state" href="#">Read now</a>
        <span style={{ fontSize: 11, color: "#717171" }}>Focus</span>
      </div>
    </div>
  ),
  play: async () => {},
};

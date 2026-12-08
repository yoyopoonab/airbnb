import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { MapChip } from "./MapChip";
import type { MapChipState } from "./MapChip";

const meta = {
  title: "Components/MapChip",
  component: MapChip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=234-2560",
    },
  },
  args: {
    children: "$99",
  },
  argTypes: {
    children: {
      control: "text",
      description: "Chip label text (e.g., price)",
    },
    state: {
      control: "inline-radio",
      options: ["default", "hover", "pressed"],
      description: "Visual state (default, hover, pressed)",
    },
    selected: {
      control: "boolean",
      description: "Selected state (black background, white text)",
    },
    viewed: {
      control: "boolean",
      description: "Viewed state (light gray background)",
    },
    favorited: {
      control: "boolean",
      description: "Show heart icon",
    },
    // Hide other props
    defaultSelected: { table: { disable: true } },
    onSelectedChange: { table: { disable: true } },
    disabled: { table: { disable: true } },
  },
} satisfies Meta<typeof MapChip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive MapChip - click to toggle selection, synced with controls */
export const Default: Story = {
  args: {
    children: "$99",
    state: "default",
    selected: false,
    viewed: false,
    favorited: false,
  },
  render: (args) => {
    const [selected, setSelected] = useState(args.selected ?? false);
    return (
      <MapChip
        {...args}
        selected={selected}
        onSelectedChange={setSelected}
      />
    );
  },
  play: async () => {},
};

/** All 6 states side by side */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", padding: 16 }}>
      {/* Default */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Default</span>
        <MapChip state="default">$99</MapChip>
      </div>

      {/* Hover */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Hover</span>
        <MapChip state="hover">$99</MapChip>
      </div>

      {/* Pressed */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Pressed</span>
        <MapChip state="pressed">$99</MapChip>
      </div>

      {/* Selected */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Selected</span>
        <MapChip selected={true}>$99</MapChip>
      </div>

      {/* Favourited */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Favourited</span>
        <MapChip favorited={true}>$99</MapChip>
      </div>

      {/* Viewed */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Viewed</span>
        <MapChip viewed={true}>$99</MapChip>
      </div>
    </div>
  ),
};

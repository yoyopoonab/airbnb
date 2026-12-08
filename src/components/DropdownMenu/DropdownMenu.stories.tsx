import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { DropdownMenu } from "./DropdownMenu";

// Credit card icon component
const CCIcon = () => (
  <svg width="42" height="31" viewBox="0 0 42 31" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" />
    <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
    <circle cx="32" cy="25" r="1" fill="currentColor" />
    <circle cx="36.0012" cy="25.0009" r="0.999835" fill="currentColor" />
  </svg>
);

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=233-1943",
    },
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default menu with 3 items, first selected, with CC icons */
export const Default: Story = {
  args: {
    items: [
      { value: "1", label: "Placeholder text", icon: <CCIcon /> },
      { value: "2", label: "Placeholder text", icon: <CCIcon /> },
      { value: "3", label: "Placeholder text", icon: <CCIcon /> },
    ],
    selectedIndex: 0,
  },
  render: (args) => {
    const [selectedIndex, setSelectedIndex] = useState(args.selectedIndex ?? 0);
    return (
      <DropdownMenu
        {...args}
        selectedIndex={selectedIndex}
        onItemClick={(_, index) => setSelectedIndex(index)}
      />
    );
  },
  play: async () => {},
};

/** Menu showing CC icons on all items */
export const WithIcons: Story = {
  args: {
    items: [
      { value: "1", label: "Option 1", icon: <CCIcon /> },
      { value: "2", label: "Option 2", icon: <CCIcon /> },
      { value: "3", label: "Option 3", icon: <CCIcon /> },
    ],
    selectedIndex: 0,
  },
  render: (args) => {
    const [selectedIndex, setSelectedIndex] = useState(args.selectedIndex ?? 0);
    return (
      <DropdownMenu
        {...args}
        selectedIndex={selectedIndex}
        onItemClick={(_, index) => setSelectedIndex(index)}
      />
    );
  },
  play: async () => {},
};

/** Menu with different selected states */
export const MultipleSelected: Story = {
  args: {
    items: [
      { value: "1", label: "First option", icon: <CCIcon /> },
      { value: "2", label: "Second option", icon: <CCIcon /> },
      { value: "3", label: "Third option", icon: <CCIcon /> },
    ],
    selectedIndex: 1,
  },
  render: (args) => {
    const [selectedIndex, setSelectedIndex] = useState(args.selectedIndex ?? 1);
    return (
      <DropdownMenu
        {...args}
        selectedIndex={selectedIndex}
        onItemClick={(_, index) => setSelectedIndex(index)}
      />
    );
  },
  play: async () => {},
};

/** All states grid */
export const AllStates = {
  render: () => {
    const items = [
      { value: "1", label: "Placeholder text", icon: <CCIcon /> },
      { value: "2", label: "Placeholder text", icon: <CCIcon /> },
      { value: "3", label: "Placeholder text", icon: <CCIcon /> },
    ];

    return (
      <div style={{ display: "flex", gap: 32, padding: 16 }}>
        {/* Default state */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#717171" }}>Default (First selected)</span>
          <DropdownMenu items={items} selectedIndex={0} />
        </div>

        {/* Second selected */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#717171" }}>Second selected</span>
          <DropdownMenu items={items} selectedIndex={1} />
        </div>

        {/* No selection */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span style={{ fontSize: 12, color: "#717171" }}>No selection</span>
          <DropdownMenu items={items} />
        </div>
      </div>
    );
  },
};

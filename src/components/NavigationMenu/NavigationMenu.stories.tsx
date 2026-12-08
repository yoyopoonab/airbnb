import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { NavigationMenu } from "./NavigationMenu";

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=237-2184",
    },
  },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default navigation menu with 5 items */
export const Default: Story = {
  args: {
    items: [
      { label: "Sign up", bold: true },
      { label: "Log in" },
      { label: "Host your home" },
      { label: "Host an experience" },
      { label: "Help" },
    ],
    separatorIndex: 1,
  },
  play: async () => {},
};

/** Menu with custom items */
export const CustomItems: Story = {
  args: {
    items: [
      { label: "Profile", bold: true },
      { label: "Settings" },
      { label: "Billing" },
      { label: "Log out" },
    ],
    separatorIndex: 2,
  },
  play: async () => {},
};

/** Menu without separator */
export const NoSeparator: Story = {
  args: {
    items: [
      { label: "Item 1" },
      { label: "Item 2" },
      { label: "Item 3" },
    ],
    separatorIndex: -1,
  },
  play: async () => {},
};

/** All states grid */
export const AllStates = {
  render: () => (
    <div style={{ display: "flex", gap: 32, padding: 16 }}>
      {/* Default */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Default (with separator)</span>
        <NavigationMenu
          items={[
            { label: "Sign up", bold: true },
            { label: "Log in" },
            { label: "Host your home" },
            { label: "Host an experience" },
            { label: "Help" },
          ]}
          separatorIndex={1}
        />
      </div>

      {/* No separator */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#717171" }}>No separator</span>
        <NavigationMenu
          items={[
            { label: "Item 1" },
            { label: "Item 2" },
            { label: "Item 3" },
          ]}
          separatorIndex={-1}
        />
      </div>

      {/* Custom items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 12, color: "#717171" }}>Custom items</span>
        <NavigationMenu
          items={[
            { label: "Profile", bold: true },
            { label: "Settings" },
            { label: "Billing" },
            { label: "Log out" },
          ]}
          separatorIndex={2}
        />
      </div>
    </div>
  ),
};

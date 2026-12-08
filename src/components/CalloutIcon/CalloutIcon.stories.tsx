import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { CalloutIcon } from "./CalloutIcon";

const meta = {
  title: "Components/CalloutIcon",
  component: CalloutIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2613",
    },
  },
  argTypes: {
    type: { control: "inline-radio", options: ["diamond", "tags", "clock"] },
  },
} satisfies Meta<typeof CalloutIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Diamond icon for Property Highlight callout */
export const Diamond: Story = {
  args: {
    type: "diamond",
  },
  play: async () => {},
};

/** Tags icon for future callout variant */
export const Tags: Story = {
  args: {
    type: "tags",
  },
  play: async () => {},
};

/** Clock icon for future callout variant */
export const Clock: Story = {
  args: {
    type: "clock",
  },
  play: async () => {},
};

/** All three icon variants side by side */
export const AllVariants = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <CalloutIcon type="diamond" />
        <span style={{ fontSize: 12, color: "#717171" }}>Diamond</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <CalloutIcon type="tags" />
        <span style={{ fontSize: 12, color: "#717171" }}>Tags</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <CalloutIcon type="clock" />
        <span style={{ fontSize: 12, color: "#717171" }}>Clock</span>
      </div>
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { HostInfo } from "./HostInfo";

const meta = {
  title: "Components/HostInfo",
  component: HostInfo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4512",
    },
  },
  args: {
    name: "Claire Vance",
    isSuperhost: true,
    summary: "4 guests · 2 bedrooms · 2 beds · 2 baths · 7 years hosting",
    description: "Architect and Pacific Northwest native. I designed this ridge-top cabin to frame the Cascade peaks and share quiet mornings above the clouds.",
  },
} satisfies Meta<typeof HostInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default host info with Superhost badge */
export const Default: Story = {
  args: {
    description: "Architect and Pacific Northwest native. I designed this cabin to share quiet mornings above the clouds."
  }
};

/** Host without Superhost badge */
export const RegularHost: Story = {
  args: {
    isSuperhost: false,
  },
  play: async () => {},
};

/** Host with custom description */
export const CustomDescription: Story = {
  args: {
    name: "John Smith",
    summary: "2 guests · 1 bedroom · 1 bed · 1 bath · 3 years hosting",
    description: "Local artist and coffee enthusiast. Love sharing my cozy downtown loft with travelers from around the world.",
  },
  play: async () => {},
};

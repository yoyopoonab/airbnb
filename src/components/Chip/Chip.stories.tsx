import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Chip } from "./Chip";
import type { ChipState } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=234-2568",
    },
  },
  args: {
    children: "Chip",
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "hover", "pressed", "focus", "selected"],
      description: "Figma: State (Default, Hover, Pressed, Focus, Select) - overrides interactive state",
    },
    selected: {
      control: "boolean",
      description: "Controlled selected state",
    },
    defaultSelected: {
      control: "boolean",
      description: "Default selected state for uncontrolled usage",
    },
    // Hide other props
    disabled: { table: { disable: true } },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive chip - click to toggle selection */
export const Default: Story = {
  args: {
    children: 1,
  },
  play: async () => {},
};

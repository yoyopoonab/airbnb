import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=208-3237",
    },
  },
  args: {
    items: [
      {
        id: "aircover",
        title: "What is AirCover?",
        content:
          "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line.",
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma: State=Closed (208:3235) */
export const Closed: Story = {
  args: {
    defaultOpen: [],
  },
  play: async () => {},
};

/** Figma: State=Open (208:3236) */
export const Open: Story = {
  args: {
    defaultOpen: ["aircover"],
  },
  play: async () => {},
};

import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { ReviewScale } from "./ReviewScale";

const defaultCategories = [
  { name: "Cleanliness", score: "4.9" },
  { name: "Accuracy", score: "5.0" },
  { name: "Check-in", score: "5.0" },
  { name: "Location", score: "4.9" },
];

const meta = {
  title: "Components/ReviewScale",
  component: ReviewScale,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4509",
    },
  },
  args: {
    rating: "4.9",
    description: "One of the most loved homes on Airbnb based on 142 verified stays",
    categories: defaultCategories,
  },
} satisfies Meta<typeof ReviewScale>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default review scale with rating and 4 categories */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeDefined();
  },
};

/** Custom rating and categories */
export const CustomRating: Story = {
  args: {
    rating: "4.8",
    description: "Highly rated by guests",
    categories: [
      { name: "Cleanliness", score: "4.8" },
      { name: "Accuracy", score: "4.7" },
      { name: "Check-in", score: "5.0" },
      { name: "Location", score: "4.5" },
    ],
  },
};

/** Perfect score */
export const PerfectScore: Story = {
  args: {
    rating: "5.0",
    description: "Perfect rating across all categories",
    categories: [
      { name: "Cleanliness", score: "5.0" },
      { name: "Accuracy", score: "5.0" },
      { name: "Check-in", score: "5.0" },
      { name: "Location", score: "5.0" },
    ],
  },
};

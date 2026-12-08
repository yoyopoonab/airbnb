import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn } from "@storybook/test";
import { Amenities } from "./Amenities";

const defaultItems = [
  { icon: "wifi", label: "Fast wifi (250 Mbps)" },
  { icon: "local_parking", label: "Free parking on premises" },
  { icon: "hot_tub", label: "Private outdoor hot tub" },
  { icon: "kitchen", label: "Fully equipped walnut kitchen" },
  { icon: "desk", label: "Dedicated workspace" },
  { icon: "ac_unit", label: "Air conditioning & heating" },
  { icon: "fireplace", label: "Indoor wood-burning fireplace" },
  { icon: "landscape", label: "Panoramic mountain view" },
];

const meta = {
  title: "Components/Amenities",
  component: Amenities,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1367-4515",
    },
  },
  args: {
    title: "What this place offers",
    items: defaultItems,
  },
} satisfies Meta<typeof Amenities>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default amenities with 8 items */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeDefined();
  },
};

/** Custom title and items */
export const CustomAmenities: Story = {
  args: {
    title: "Property amenities",
    items: [
      { icon: "pool", label: "Swimming pool" },
      { icon: "fitness_center", label: "Gym" },
      { icon: "restaurant", label: "Restaurant" },
      { icon: "spa", label: "Spa" },
    ],
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeDefined();
  },
};

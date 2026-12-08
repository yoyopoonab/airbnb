import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { ReviewCard } from "./ReviewCard";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-7309",
    },
  },
  args: {
    name: "Marcus Chen",
    date: "October 2026",
    rating: 5,
    reviewText: "Waking up above the mist with views of the ridge was unforgettable. The kitchen and cedar hot tub were spotless.",
  },
  argTypes: {
    rating: {
      control: { type: "range", min: 1, max: 5, step: 1 },
      description: "Star rating (1-5)",
    },
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default review card */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement).toBeDefined();
  },
};

/** Review with short text */
export const ShortReview: Story = {
  args: {
    reviewText: "Great place!",
  },
};

/** Review with long text */
export const LongReview: Story = {
  args: {
    reviewText: "This was an absolutely amazing experience. The location was perfect, the host was incredibly responsive, and the amenities were top-notch. We especially loved the cedar hot tub under the stars. The kitchen was fully equipped and the beds were very comfortable. Would definitely recommend to anyone looking for a peaceful getaway!",
  },
};

/** Review with 3-star rating */
export const ThreeStarRating: Story = {
  args: {
    rating: 3,
  },
};

/** Review with avatar */
export const WithAvatar: Story = {
  args: {
    avatarUrl: "https://i.pravatar.cc/150?img=12",
  },
};

/** All review variants */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Default (5 stars)</span>
        <ReviewCard
          name="Marcus Chen"
          date="October 2026"
          rating={5}
          reviewText="Waking up above the mist with views of the ridge was unforgettable. The kitchen and cedar hot tub were spotless."
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Short Review</span>
        <ReviewCard
          name="Sarah Johnson"
          date="September 2026"
          rating={5}
          reviewText="Great place!"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>3-Star Rating</span>
        <ReviewCard
          name="David Kim"
          date="August 2026"
          rating={3}
          reviewText="Nice place but could use some updates."
        />
      </div>
    </div>
  ),
};

import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-6999",
    },
  },
  args: {
    onFavorite: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Listing Card - Default variant */
export const ListingCard: Story = {
  args: {
    variant: "listing",
    title: "Cotswolds Stone Cottage",
    location: "Bibury, UK",
    rating: "4.88",
    price: "$195",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const heartButton = canvas.getByRole("button", { name: "Save" });
    await userEvent.click(heartButton);
    await expect(meta.args.onFavorite).toHaveBeenCalled();
  },
};

/** Stay Card - Discount variant */
export const StayCard: Story = {
  args: {
    variant: "stay",
    title: "Hinoki Cedar Bath Stay",
    rating: "4.94 (128)",
    price: "$240",
    originalPrice: "$289",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
  },
};

/** Content Card - Article variant */
export const ContentCard: Story = {
  args: {
    variant: "content",
    title: "World",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=350&fit=crop",
  },
};

/** Text Card - Article card style with image and text below */
export const TextCard: Story = {
  args: {
    variant: "text",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=500&h=350&fit=crop",
    children: (
      <p style={{ margin: 0, fontSize: 14, color: "#222222", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        5 architectural ryokans worth planning a trip around
      </p>
    ),
  },
};

/** Article Card - For "More to explore" section */
export const ArticleCard: Story = {
  args: {
    variant: "article",
    title: "5 architectural ryokans worth planning a trip around",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=500&h=350&fit=crop",
  },
};

/** Guide Card - Editorial card with label and button */
export const GuideCard: Story = {
  args: {
    variant: "guide",
    label: "CITY GUIDE · PARIS",
    title: "Where the best Paris hosts stay",
    buttonText: "Read now",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=200&h=150&fit=crop",
  },
};

/** Hero Card - Full-width banner with gradient */
export const HeroCard: Story = {
  args: {
    variant: "hero",
    badgeText: "Powered by Airbnb",
    title: "Plan your kind of trip",
    description: "Get custom stays and local picks tailored to how you travel—from quiet cedar villas to sunlit coastal retreats.",
    buttonText: "Start a trip with AI",
  },
  parameters: {
    layout: "fullscreen",
  },
};

/** Promo Card - Split layout with image and content */
export const PromoCard: Story = {
  args: {
    variant: "promo",
    label: "IN PARTNERSHIP WITH LOCAL HOSTS",
    title: "Beyond summer: 12 autumn coastal cottages",
    description: "Crisp harbor mornings, cedar-shingled porches, and quiet off-season coves along the New England coast.",
    buttonText: "View now",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
  },
};

/** Reservation Card - Booking summary with price breakdown */
export const ReservationCard: Story = {
  args: {
    variant: "reservation",
    originalPrice: "$500",
    price: "$440",
    rating: "4.99 · 337 reviews",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    priceBreakdown: [
      { label: "$500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", discount: true },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    total: "$2,400",
  },
};

/** All Card variants */
export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, padding: 16, flexWrap: "wrap" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Listing</span>
        <Card
          variant="listing"
          title="Cotswolds Stone Cottage"
          location="Bibury, UK"
          rating="4.88"
          price="$195"
          image="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Stay</span>
        <Card
          variant="stay"
          title="Hinoki Cedar Bath Stay"
          rating="4.94"
          price="$240"
          originalPrice="$289"
          image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Content</span>
        <Card
          variant="content"
          title="World"
          image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=350&fit=crop"
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Text</span>
        <Card variant="text" image="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=500&h=350&fit=crop">
          <p style={{ margin: 0, fontSize: 14, color: "#222222", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>5 architectural ryokans worth planning a trip around</p>
        </Card>
      </div>
    </div>
  ),
};

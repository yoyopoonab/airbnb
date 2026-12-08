/* @ds-generated cdb47e7dc12c5b50 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: IconButton (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "./IconButton";
import type { IconButtonIcon } from "./IconButton";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-7236",
    },
  },
  args: {
    label: "Icon button",
    icon: "heart",
    variant: "secondary",
    size: "l",
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary"] },
    icon: { control: "select", options: ["heart", "arrowRight", "chevronLeft", "chevronRight", "user"] },
    size: { control: "inline-radio", options: ["s", "l"] },
    favourited: { control: "boolean" },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Secondary style with Heart icon - Default state */
export const HeartDefault: Story = {
  args: { icon: "heart", variant: "secondary", size: "l" },
};

/** Secondary style with Heart icon - Favourited state */
export const HeartFavourited: Story = {
  args: { icon: "heart", variant: "secondary", size: "l", favourited: true },
};

/** Secondary style with Arrow Right icon */
export const ArrowRight: Story = {
  args: { icon: "arrowRight", variant: "secondary", size: "l" },
};

/** Secondary style with Chevron Left icon */
export const ChevronLeft: Story = {
  args: { icon: "chevronLeft", variant: "secondary", size: "l" },
};

/** Secondary style with Chevron Right icon */
export const ChevronRight: Story = {
  args: { icon: "chevronRight", variant: "secondary", size: "l" },
};

/** Primary style with User icon */
export const PrimaryUser: Story = {
  args: { icon: "user", variant: "primary", size: "l" },
};

/** All icons with all states */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const iconList: IconButtonIcon[] = ["heart", "arrowRight", "chevronLeft", "chevronRight"];
    const states = ["Default", "Hover", "Pressed", "Focus", "Disabled", "Favourited"] as const;

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 24, padding: 16 }}>
        {iconList.map((iconName) => (
          <div key={iconName} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span style={{ fontSize: 14, fontWeight: 590, color: "#222222", textTransform: "capitalize" }}>
              {iconName.replace(/([A-Z])/g, " $1").trim()}
            </span>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              {states.map((state) => {
                const isFavourited = state === "Favourited" && iconName === "heart";
                const isDisabled = state === "Disabled";
                const stateClass =
                  state === "Hover"
                    ? "ds-iconbutton--hover-state"
                    : state === "Pressed"
                      ? "ds-iconbutton--pressed-state"
                      : state === "Focus"
                        ? "ds-iconbutton--focus-state"
                        : state === "Disabled"
                          ? "ds-iconbutton--disabled-state"
                          : "";

                return (
                  <div key={state} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <IconButton
                      icon={iconName}
                      variant="secondary"
                      size="l"
                      label={`${iconName} - ${state}`}
                      disabled={isDisabled}
                      favourited={isFavourited}
                      className={stateClass}
                    />
                    <span style={{ fontSize: 11, color: "#717171" }}>{state}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  },
  play: async () => {},
};

/** Size comparison: S and L */
export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 16 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <IconButton icon="heart" variant="secondary" size="s" label="Heart S" />
        <span style={{ fontSize: 12, color: "#717171" }}>Size S (24px)</span>
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <IconButton icon="heart" variant="secondary" size="l" label="Heart L" />
        <span style={{ fontSize: 12, color: "#717171" }}>Size L (32px)</span>
      </div>
    </div>
  ),
};

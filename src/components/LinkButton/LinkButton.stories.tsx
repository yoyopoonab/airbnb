import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { LinkButton } from "./LinkButton";
import type { LinkButtonIcon } from "./LinkButton";

const meta = {
  title: "Components/LinkButton",
  component: LinkButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1336-7307",
    },
  },
  args: {
    icon: "grid",
    children: "Show all photos",
  },
  argTypes: {
    icon: { control: "select", options: ["grid", "share", "heart"] },
  },
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Show all photos button - Default state */
export const ShowAllPhotos: Story = {
  args: { icon: "grid", children: "Show all photos" },
};

/** Share button - Default state */
export const Share: Story = {
  args: { icon: "share", children: "Share" },
};

/** Save button - Default state */
export const Save: Story = {
  args: { icon: "heart", children: "Save" },
};

/** All variants and states */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const variants: { icon: LinkButtonIcon; label: string }[] = [
      { icon: "grid", label: "Show all photos" },
      { icon: "share", label: "Share" },
      { icon: "heart", label: "Save" },
    ];
    const states = ["Default", "Hover", "Pressed"] as const;

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: 16 }}>
        {variants.map((variant) => (
          <div key={variant.icon} style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {states.map((state) => {
              const stateClass =
                state === "Hover"
                  ? "ds-linkbutton--hover-state"
                  : state === "Pressed"
                    ? "ds-linkbutton--pressed-state"
                    : "";

              return (
                <div key={state} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <LinkButton
                    icon={variant.icon}
                    className={stateClass}
                  >
                    {variant.label}
                  </LinkButton>
                  <span style={{ fontSize: 11, color: "#717171" }}>{state}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    );
  },
  play: async () => {},
};

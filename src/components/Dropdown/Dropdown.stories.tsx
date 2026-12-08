import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Dropdown } from "./Dropdown";
import type { DropdownState } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=233-1865",
    },
  },
  args: {
    placeholder: "Placeholder text",
    state: "default",
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "hover", "focus", "loading"],
      description: "Visual state (default, hover, focus, loading)",
    },
    label: { control: "text", description: "Optional label text above the input" },
    icon: { control: "boolean", description: "Show credit card icon inside input" },
    placeholder: { control: "text", description: "Placeholder text" },
    disabled: { control: "boolean", description: "Disabled state" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default state without label or icon */
export const Default: Story = {
  args: {
    placeholder: "Placeholder text",
    state: "default",
  },
  play: async () => {},
};

/** With label text */
export const WithLabel: Story = {
  args: {
    label: "Label",
    placeholder: "Placeholder text",
    state: "default",
  },
  argTypes: {
    icon: { table: { disable: true } },
  },
  play: async () => {},
};

/** With credit card icon */
export const WithIcon: Story = {
  args: {
    icon: true,
    placeholder: "Placeholder text",
    state: "default",
  },
  play: async () => {},
};

/** All states grid: Default, Hover, Focus, Loading across Default, With Label, With Icon variants */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const states: DropdownState[] = ["default", "hover", "focus", "loading"];
    const stateLabels = ["Default", "Hover", "Focus", "Loading"];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 16 }}>
        {/* Row 1: Default (no label, no icon) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 590, margin: 0 }}>Default (Label: Off, Icon: Off)</h3>
          <div style={{ display: "flex", gap: 16 }}>
            {states.map((state, i) => (
              <div key={state} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#717171" }}>{stateLabels[i]}</span>
                <Dropdown placeholder="Placeholder text" state={state} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: With Label (label on, no icon) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 590, margin: 0 }}>With Label (Label: On, Icon: Off)</h3>
          <div style={{ display: "flex", gap: 16 }}>
            {states.map((state, i) => (
              <div key={state} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#717171" }}>{stateLabels[i]}</span>
                <Dropdown label="Label" icon={false} placeholder="Placeholder text" state={state} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: With Icon (no label, icon on) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 590, margin: 0 }}>With Icon (Label: Off, Icon: On)</h3>
          <div style={{ display: "flex", gap: 16 }}>
            {states.map((state, i) => (
              <div key={state} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#717171" }}>{stateLabels[i]}</span>
                <Dropdown icon={true} placeholder="Placeholder text" state={state} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
};

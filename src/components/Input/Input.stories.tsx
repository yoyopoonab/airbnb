import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Input } from "./Input";
import type { InputState, InputStatus } from "./Input";

// Calendar icon component
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.33333 1.33333V2.66667M10.6667 1.33333V2.66667M2.66667 10.6667H13.3333M4 5.33333H12C12.7364 5.33333 13.3333 5.93029 13.3333 6.66667V12.6667C12.6667 12.6667 4 12.6667 4 12.6667C3.26362 12.6667 2.66667 12.0697 2.66667 11.3333V6.66667C2.66667 5.93029 3.26362 5.33333 4 5.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Extended args type for Storybook controls
type InputStoryArgs = {
  label?: string;
  showLabel?: boolean;
  helperText?: string;
  showHelperText?: boolean;
  errorMessage?: string;
  icon?: boolean;
  state?: InputState;
  status?: InputStatus;
  placeholder?: string;
  disabled?: boolean;
  defaultValue?: string;
};

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=208-2159",
    },
  },
  args: {
    placeholder: "Placeholder text",
    state: "default",
    status: "default",
    showLabel: false,
    showHelperText: false,
    icon: false,
    label: "Label",
    helperText: "Helper text",
    errorMessage: "Error message",
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "hover", "filled", "focus"],
      description: "State: Default, Hover, Filled, Focus",
    },
    status: {
      control: "inline-radio",
      options: ["default", "error"],
      description: "Status: Default, Error",
    },
    showLabel: {
      control: "boolean",
      description: "Label: On/Off",
    },
    showHelperText: {
      control: "boolean",
      description: "Helper Text: On/Off",
    },
    icon: {
      control: "boolean",
      description: "Icon: On/Off",
    },
    // Hide text fields from controls
    label: { table: { disable: true } },
    helperText: { table: { disable: true } },
    errorMessage: { table: { disable: true } },
    disabled: { control: "boolean", description: "Disabled state" },
    placeholder: { control: "text", description: "Placeholder text" },
    defaultValue: { table: { disable: true } },
  },
} satisfies Meta<InputStoryArgs>;

export default meta;
type Story = StoryObj<InputStoryArgs>;

/** Default state */
export const Default: Story = {
  render: (args) => (
    <Input
      label={args.showLabel ? args.label : undefined}
      helperText={args.showHelperText ? args.helperText : undefined}
      errorMessage={args.status === "error" ? args.errorMessage : undefined}
      icon={args.icon ? <CalendarIcon /> : undefined}
      state={args.state}
      status={args.status}
      placeholder={args.placeholder}
      disabled={args.disabled}
    />
  ),
};

/** Hover state */
export const Hover: Story = {
  args: {
    state: "hover",
  },
  render: (args) => (
    <Input
      label={args.showLabel ? args.label : undefined}
      helperText={args.showHelperText ? args.helperText : undefined}
      errorMessage={args.status === "error" ? args.errorMessage : undefined}
      icon={args.icon ? <CalendarIcon /> : undefined}
      state={args.state}
      status={args.status}
      placeholder={args.placeholder}
      disabled={args.disabled}
    />
  ),
};

/** Filled state */
export const Filled: Story = {
  args: {
    state: "filled",
    defaultValue: "Input value",
  },
  render: (args) => (
    <Input
      label={args.showLabel ? args.label : undefined}
      helperText={args.showHelperText ? args.helperText : undefined}
      errorMessage={args.status === "error" ? args.errorMessage : undefined}
      icon={args.icon ? <CalendarIcon /> : undefined}
      state={args.state}
      status={args.status}
      placeholder={args.placeholder}
      disabled={args.disabled}
      defaultValue={args.defaultValue}
    />
  ),
};

/** Focus state */
export const Focus: Story = {
  args: {
    state: "focus",
  },
  render: (args) => (
    <Input
      label={args.showLabel ? args.label : undefined}
      helperText={args.showHelperText ? args.helperText : undefined}
      errorMessage={args.status === "error" ? args.errorMessage : undefined}
      icon={args.icon ? <CalendarIcon /> : undefined}
      state={args.state}
      status={args.status}
      placeholder={args.placeholder}
      disabled={args.disabled}
    />
  ),
};

/** All states grid */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const states: InputState[] = ["default", "hover", "filled", "focus"];
    const stateLabels = ["Default", "Hover", "Filled", "Focus"];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: 16 }}>
        {/* Default Status */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 590, margin: 0 }}>Status: Default</h3>
          <div style={{ display: "flex", gap: 16 }}>
            {states.map((state, i) => (
              <div key={state} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#717171" }}>{stateLabels[i]}</span>
                <Input
                  label="Label"
                  helperText="Helper text"
                  placeholder="Placeholder text"
                  state={state}
                  status="default"
                  defaultValue={state === "filled" ? "Input value" : undefined}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Error Status */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontSize: 14, fontWeight: 590, margin: 0 }}>Status: Error</h3>
          <div style={{ display: "flex", gap: 16 }}>
            {states.map((state, i) => (
              <div key={state} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, color: "#717171" }}>{stateLabels[i]}</span>
                <Input
                  label="Label"
                  errorMessage="Error message"
                  placeholder="Placeholder text"
                  state={state}
                  status="error"
                  defaultValue={state === "filled" ? "Input value" : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
  play: async () => {},
};

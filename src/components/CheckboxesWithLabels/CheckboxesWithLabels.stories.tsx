import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CheckboxesWithLabels } from "./CheckboxesWithLabels";

type CheckboxesWithLabelsStoryArgs = {
  label?: string;
  description?: string;
  size?: "sm" | "md";
  checked?: boolean;
};

const meta = {
  title: "Components/CheckboxesWithLabels",
  component: CheckboxesWithLabels,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    label: { control: "text", description: "Label text" },
    description: { control: "text", description: "Optional description/subtext" },
    size: { control: "inline-radio", options: ["sm", "md"], description: "Size variant" },
    checked: { control: "boolean", description: "Figma: Status (Unchecked / Checked)" },
  },
} satisfies Meta<CheckboxesWithLabelsStoryArgs>;

export default meta;
type Story = StoryObj<CheckboxesWithLabelsStoryArgs>;

/** Default - Single interactive checkbox with label */
export const Default: Story = {
  args: {
    label: "Shared room",
    description: "",
    size: "md",
    checked: false,
  },
  render: (args) => (
    <div style={{ padding: "8px" }}>
      <CheckboxesWithLabels
        label={args.label}
        description={args.description}
        size={args.size}
        checked={args.checked}
      />
    </div>
  ),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkboxeswithlabels")).toBeInTheDocument();
  },
};

/** With Labels - Checkbox with label and description */
export const WithLabels: Story = {
  args: {
    label: "Shared room",
    description: "A sleeping space and common areas that may be shared with others",
    size: "md",
    checked: false,
  },
  render: (args) => (
    <div style={{ padding: "8px" }}>
      <CheckboxesWithLabels
        label={args.label}
        description={args.description}
        size={args.size}
        checked={args.checked}
      />
    </div>
  ),
};

/* @ds-generated 1cd6efc8d8c89bbb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Checkbox (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Checkbox } from "./Checkbox";

type CheckboxStoryArgs = {
  state?: "default" | "hover" | "focus";
  checked?: boolean;
};

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=209-1420&m=dev",
    },
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "hover", "focus"],
      description: "Figma: State (default, hover, focus)",
    },
    checked: {
      control: "boolean",
      description: "Figma: Status (unchecked, checked)",
    },
  },
} satisfies Meta<CheckboxStoryArgs>;

export default meta;
type Story = StoryObj<CheckboxStoryArgs>;

/** Checkbox with state and checked controls */
export const Default: Story = {
  args: {
    state: "default",
    checked: false,
  },
  render: (args) => (
    <div data-state={args.state} style={{ padding: "8px" }}>
      <Checkbox checked={args.checked} />
    </div>
  ),
  play: async () => {},
};

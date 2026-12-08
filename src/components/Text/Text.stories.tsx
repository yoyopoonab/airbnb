import { createRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "../Button";
import { Text } from "./Text";
import type { TextAs, TextSize, TextWeight, TextDecoration, TextTone } from "./Text";

const tags: TextAs[] = ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6"];
const sizes: TextSize[] = ["micro", "body-xs", "body-sm", "body-md", "body-lg", "body-xl", "body-2xl", "header"];
const weights: TextWeight[] = ["regular", "medium", "semibold"];
const decorations: TextDecoration[] = ["none", "underline"];
const tones: TextTone[] = ["default", "secondary"];
const rootRef = createRef<HTMLElement>();
const keyboardClick = fn();

const meta = {
  title: "Components/Text",
  component: Text,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { children: "Sample text" },
  argTypes: {
    as: { control: "select", options: tags },
    size: { control: "inline-radio", options: sizes },
    weight: { control: "inline-radio", options: weights },
    decoration: { control: "inline-radio", options: decorations },
    tone: { control: "inline-radio", options: tones },
  },
} satisfies Meta<typeof Text>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Text {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByTestId("ds-text");
    await expect(element.tagName.toLowerCase()).toBe(args.as ?? "span");
    await expect(element).toHaveTextContent(String(args.children));
    await expect(rootRef.current).toBe(element);
  },
};

export const AllSizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      {sizes.map((size) => (
        <Text key={size} size={size} weight="regular">
          {size}: The quick brown fox jumps over the lazy dog
        </Text>
      ))}
    </div>
  ),
};

export const AllWeights: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      {weights.map((weight) => (
        <Text key={weight} size="body-lg" weight={weight}>
          {weight}: The quick brown fox jumps over the lazy dog
        </Text>
      ))}
    </div>
  ),
};

export const Underlined: Story = {
  args: { size: "body-lg", weight: "semibold", decoration: "underline", children: "Underlined text" },
};

export const Secondary: Story = {
  args: { size: "body-lg", tone: "secondary", children: "Secondary text" },
};

/** All Figma typography styles: 8 sizes × 3 weights × 2 decorations × 2 tones = 96 combinations */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 2)" }}>
      {sizes.map((size) => (
        <div key={size} style={{ marginBottom: "calc(var(--spacing) * 4)" }}>
          <Text size="body-xs" weight="semibold" tone="secondary">{size.toUpperCase()}</Text>
          <div style={{ display: "grid", gap: "calc(var(--spacing) * 1)", marginTop: "calc(var(--spacing) * 1)" }}>
            {weights.map((weight) => (
              decorations.map((decoration) => (
                <Text key={`${size}-${weight}-${decoration}`} size={size} weight={weight} decoration={decoration}>
                  {weight} {decoration === "underline" ? "(underlined)" : ""}
                </Text>
              ))
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

/** Checks that static Text does not get in the way when Tab moves between buttons. */
export const KeyboardFlow: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <Button onClick={keyboardClick}>Previous action</Button>
      <Text>Static text</Text>
      <Button onClick={keyboardClick}>Next action</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [before, after] = canvas.getAllByRole("button");
    keyboardClick.mockClear();
    await userEvent.click(before!);
    await userEvent.click(after!);
    await expect(keyboardClick).toHaveBeenCalledTimes(2);
    before!.focus();
    await userEvent.tab();
    await expect(after).toHaveFocus();
    await expect(canvas.getByTestId("ds-text")).not.toHaveAttribute("tabindex");
    await userEvent.tab({ shift: true });
    await expect(before).toHaveFocus();
  },
};

/** All HTML tag variants: span, p, h1-h6 */
export const AllTags: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
      {tags.map((tag) => (
        <Text key={tag} as={tag} size="body-lg" weight="regular">
          {tag}: The quick brown fox jumps over the lazy dog
        </Text>
      ))}
    </div>
  ),
};

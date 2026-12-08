import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { Tooltip } from "./Tooltip";
import type { TooltipItem } from "./Tooltip";

const defaultItems: TooltipItem[] = [
  { label: "Traveler's Stories", onClick: fn() },
  { label: "Travel Stories", onClick: fn() },
  { label: "Travel Games", onClick: fn() },
];

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=1335-6263",
    },
  },
  args: {
    items: defaultItems,
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Default state - tooltip menu with 3 items */
export const Default: Story = {
  args: {
    items: defaultItems,
  },
  play: async () => {},
};

/** Hover state - second item highlighted */
export const Hover: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="ds-tooltip" data-testid="ds-tooltip">
      <svg className="ds-tooltip__svg" width="178" height="135" viewBox="0 0 178 135" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden>
        <use xlinkHref="#stroke0_1335_6216-hover" fill="white" />
        <mask id="stroke1_1335_6216-hover" fill="white">
          <use xlinkHref="#stroke0_1335_6216-hover" />
        </mask>
        <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H162C170.837 8.55778 178 15.7212 178 24.5578V118.558C178 127.394 170.837 134.558 162 134.558H16C7.16344 134.558 0 127.394 0 118.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" strokeWidth="2" stroke="#D3D3D3" mask="url(#stroke1_1335_6216-hover)" />
        <defs>
          <path id="stroke0_1335_6216-hover" d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V118.558C0 127.394 7.16344 134.558 16 134.558H162C170.837 134.558 178 127.394 178 118.558V24.5578C178 15.7212 170.837 8.55778 162 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" />
        </defs>
      </svg>
      <ul className="ds-tooltip__list" role="menu">
        <li className="ds-tooltip__item" role="menuitem">Traveler's Stories</li>
        <li className="ds-tooltip__item ds-tooltip__item--hover" role="menuitem">Travel Stories</li>
        <li className="ds-tooltip__item" role="menuitem">Travel Games</li>
      </ul>
    </div>
  ),
};

/** Pressed state - third item pressed */
export const Pressed: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="ds-tooltip" data-testid="ds-tooltip">
      <svg className="ds-tooltip__svg" width="178" height="135" viewBox="0 0 178 135" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden>
        <use xlinkHref="#stroke0_1335_6216-pressed" fill="white" />
        <mask id="stroke1_1335_6216-pressed" fill="white">
          <use xlinkHref="#stroke0_1335_6216-pressed" />
        </mask>
        <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H162C170.837 8.55778 178 15.7212 178 24.5578V118.558C178 127.394 170.837 134.558 162 134.558H16C7.16344 134.558 0 127.394 0 118.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" strokeWidth="2" stroke="#D3D3D3" mask="url(#stroke1_1335_6216-pressed)" />
        <defs>
          <path id="stroke0_1335_6216-pressed" d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V118.558C0 127.394 7.16344 134.558 16 134.558H162C170.837 134.558 178 127.394 178 118.558V24.5578C178 15.7212 170.837 8.55778 162 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" />
        </defs>
      </svg>
      <ul className="ds-tooltip__list" role="menu">
        <li className="ds-tooltip__item" role="menuitem">Traveler's Stories</li>
        <li className="ds-tooltip__item" role="menuitem">Travel Stories</li>
        <li className="ds-tooltip__item ds-tooltip__item--pressed" role="menuitem">Travel Games</li>
      </ul>
    </div>
  ),
};

/** All states shown together */
export const AllStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 32, padding: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Default</span>
        <Tooltip items={defaultItems} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Hover</span>
        <div className="ds-tooltip" data-testid="ds-tooltip">
          <svg className="ds-tooltip__svg" width="178" height="135" viewBox="0 0 178 135" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden>
            <use xlinkHref="#stroke0_1335_6216-all-hover" fill="white" />
            <mask id="stroke1_1335_6216-all-hover" fill="white">
              <use xlinkHref="#stroke0_1335_6216-all-hover" />
            </mask>
            <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H162C170.837 8.55778 178 15.7212 178 24.5578V118.558C178 127.394 170.837 134.558 162 134.558H16C7.16344 134.558 0 127.394 0 118.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" strokeWidth="2" stroke="#D3D3D3" mask="url(#stroke1_1335_6216-all-hover)" />
            <defs>
              <path id="stroke0_1335_6216-all-hover" d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V118.558C0 127.394 7.16344 134.558 16 134.558H162C170.837 134.558 178 127.394 178 118.558V24.5578C178 15.7212 170.837 8.55778 162 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" />
            </defs>
          </svg>
          <ul className="ds-tooltip__list" role="menu">
            <li className="ds-tooltip__item" role="menuitem">Traveler's Stories</li>
            <li className="ds-tooltip__item ds-tooltip__item--hover" role="menuitem">Travel Stories</li>
            <li className="ds-tooltip__item" role="menuitem">Travel Games</li>
          </ul>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ fontSize: 14, fontWeight: 590, color: "#222222" }}>Pressed</span>
        <div className="ds-tooltip" data-testid="ds-tooltip">
          <svg className="ds-tooltip__svg" width="178" height="135" viewBox="0 0 178 135" fill="none" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden>
            <use xlinkHref="#stroke0_1335_6216-all-pressed" fill="white" />
            <mask id="stroke1_1335_6216-all-pressed" fill="white">
              <use xlinkHref="#stroke0_1335_6216-all-pressed" />
            </mask>
            <path d="M49.2794 0.306625C49.6728 -0.102208 50.3272 -0.102208 50.7206 0.306625L58.6603 8.55778H162C170.837 8.55778 178 15.7212 178 24.5578V118.558C178 127.394 170.837 134.558 162 134.558H16C7.16344 134.558 0 127.394 0 118.558V24.5578C0 15.7212 7.16344 8.55778 16 8.55778H41.3397L49.2794 0.306625Z" strokeWidth="2" stroke="#D3D3D3" mask="url(#stroke1_1335_6216-all-pressed)" />
            <defs>
              <path id="stroke0_1335_6216-all-pressed" d="M50.7206 0.306625C50.3272 -0.102208 49.6728 -0.102208 49.2794 0.306625L41.3397 8.55778H16C7.16344 8.55778 0 15.7212 0 24.5578V118.558C0 127.394 7.16344 134.558 16 134.558H162C170.837 134.558 178 127.394 178 118.558V24.5578C178 15.7212 170.837 8.55778 162 8.55778H58.6603L50.7206 0.306625Z" fillRule="evenodd" clipRule="evenodd" />
            </defs>
          </svg>
          <ul className="ds-tooltip__list" role="menu">
            <li className="ds-tooltip__item" role="menuitem">Traveler's Stories</li>
            <li className="ds-tooltip__item" role="menuitem">Travel Stories</li>
            <li className="ds-tooltip__item ds-tooltip__item--pressed" role="menuitem">Travel Games</li>
          </ul>
        </div>
      </div>
    </div>
  ),
};

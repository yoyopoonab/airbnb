import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tpCBuf109h7riBcXOw0mHm/Airbnb-UI-Kit--Community---Copy-?node-id=235-2641",
    },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Property Highlight callout with icon */
export const PropertyHighlight: Story = {
  args: {
    variant: "property-highlight",
    title: "This is a rare find.",
    description: "Hope's place on Airbnb is usually fully booked.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 30.8792 30.3859" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="Group 1">
          <path id="Vector 3" d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z" fill="#F6D7DF"/>
          <mask id="stroke0_1347_7420" fill="white">
            <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z"/>
          </mask>
          <path id="Polygon 1" d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z" stroke="#D03660" strokeWidth="2.38321" mask="url(#stroke0_1347_7420)"/>
          <path id="Vector 1" d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13" stroke="#D03660" strokeWidth="1.1916"/>
          <path id="Vector 2" d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981" stroke="#D03660" strokeWidth="1.1916"/>
        </g>
      </svg>
    ),
  },
  play: async () => {},
};

/** Cancelation callout with reservation details */
export const Cancelation: Story = {
  args: {
    variant: "cancelation",
    reservationTitle: "Your reservation",
    status: "CANCELED",
    propertyName: "tiny house, tiny farm",
    reservationCode: "Reservation code: XMPQKAPZ6D",
    image: <div style={{ width: "100%", height: "100%", backgroundColor: "#DDDDDD", borderRadius: "12px" }} />,
  },
  play: async () => {},
};

/** Both variants side by side */
export const Matrix = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Callout
        variant="property-highlight"
        title="This is a rare find."
        description="Hope's place on Airbnb is usually fully booked."
        icon={
          <svg width="32" height="32" viewBox="0 0 30.8792 30.3859" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="Group 1">
              <path id="Vector 3" d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z" fill="#F6D7DF"/>
              <mask id="stroke0_1347_7420" fill="white">
                <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z"/>
              </mask>
              <path id="Polygon 1" d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z" stroke="#D03660" strokeWidth="2.38321" mask="url(#stroke0_1347_7420)"/>
              <path id="Vector 1" d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13" stroke="#D03660" strokeWidth="1.1916"/>
              <path id="Vector 2" d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981" stroke="#D03660" strokeWidth="1.1916"/>
            </g>
          </svg>
        }
      />
      <Callout
        variant="cancelation"
        reservationTitle="Your reservation"
        status="CANCELED"
        propertyName="tiny house, tiny farm"
        reservationCode="Reservation code: XMPQKAPZ6D"
        image={<div style={{ width: "100%", height: "100%", backgroundColor: "#DDDDDD", borderRadius: "12px" }} />}
      />
    </div>
  ),
};

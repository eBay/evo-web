import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { EvoButton } from "../button";
import { EvoFloatingLabel, EvoLabel } from "../field";
import { EvoTextarea } from "./textarea";

const meta: Meta<typeof EvoTextarea> = {
  title: "Form Input/EvoTextarea",
  component: EvoTextarea,

  argTypes: {
    inputSize: {
      control: "select",
      options: ["regular", "large"],
    },
    fluid: {
      control: "boolean",
    },
    invalid: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof EvoTextarea>;

/** A standard multi-line input has an accessible name. */
export const Default: Story = {
  args: {
    "aria-label": "Message to seller",
    placeholder: "Ask about item condition or delivery",
  },
};

/** `EvoFloatingLabel` puts the label inside the textarea, over an opaque background. */
export const FloatingLabel: Story = {
  render: (args) => (
    <EvoFloatingLabel>
      <EvoLabel htmlFor="floating-description">Description</EvoLabel>
      <EvoTextarea {...args} id="floating-description" />
    </EvoFloatingLabel>
  ),
};

function ControlledExample(args: Story["args"]) {
  const [value, setValue] = useState("");

  return (
    <>
      <EvoTextarea
        {...args}
        aria-label="Listing description"
        placeholder="Describe the item’s condition and included accessories."
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
      />
      <pre>{value}</pre>
      <EvoButton onClick={() => setValue("")}>Clear description</EvoButton>
    </>
  );
}

/** Controlled state keeps the value owned by the surrounding form. */
export const Controlled: Story = {
  render: (args) => <ControlledExample {...args} />,
};

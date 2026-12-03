import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import ControllableTemplate from "./examples/controllable.marko";
import ControllableCode from "./examples/controllable.marko?raw";

export default {
  title: "form input/evo-date-input",
  component: Component,
  args: {
    floatingLabel: "Purchase date",
    a11yOpenPopoverText: "Open calendar",
  },
  parameters: {
    docs: {
      description: {
        component: Readme,
      },
    },
  },

  argTypes: {
    value: {
      controllable: true,
      type: "string",
      control: "text",
      description:
        'The committed date as `YYYY-MM-DD`, or `""` when the field is empty',
    },
    open: {
      controllable: true,
      type: "boolean",
      control: "boolean",
      description: "Whether the calendar popover is showing",
    },
    floatingLabel: {
      type: "string",
      control: "text",
      description: "Label shown above the date, which also names the field",
    },
    name: {
      type: "string",
      control: "text",
      description: "Form field name for the `YYYY-MM-DD` value",
    },
    locale: {
      type: "string",
      control: "text",
      description:
        "BCP 47 language tag that sets the order and separators of the date's parts and the language of the format hint. Defaults to `navigator.language`.",
    },
    a11yOpenPopoverText: {
      type: { name: "string", required: true },
      control: "text",
      description:
        "Accessible label for the button that opens the calendar popover",
      table: { defaultValue: { summary: "open calendar" } },
    },
    collapseOnSelect: {
      type: "boolean",
      control: "boolean",
      description: "Closes the calendar after a selection",
    },
    disabled: {
      type: "boolean",
      control: "boolean",
      description: "Disables the input and the calendar button",
    },
    readonly: {
      type: "boolean",
      control: "boolean",
      description: "Prevents typing and calendar selection",
    },
    invalid: {
      type: "boolean",
      control: "boolean",
      description: "Indicates a field-level error with red border",
    },
    detachPopover: {
      type: "boolean",
      control: "boolean",
      description:
        "Detaches the overlay from its container so a scrolling or `overflow: hidden` ancestor can't clip it. The overlay then repositions as the page scrolls instead of moving with its container.",
      table: { defaultValue: { summary: "false" } },
    },
    onInvalidDate: {
      description:
        "Called with `(event, target, value, index)` when the field commits text (on blur or Enter) that cannot be parsed as a date",
    },
    calendar: {
      description: "Attributes forwarded to the internal `evo-calendar`",
      "@": {},
    },
    ["<span> attributes" as any]: {
      description:
        "All attributes and event handlers from [the native HTML `<span>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span) will be passed through to the root element",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(DefaultTemplate, DefaultCode);
export const Controllable = buildExtensionTemplate(
  ControllableTemplate,
  ControllableCode,
  {
    a11yOpenPopoverText: "Open calendar",
  },
);

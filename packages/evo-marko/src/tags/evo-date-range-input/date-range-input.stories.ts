import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import ControllableTemplate from "./examples/controllable.marko";
import ControllableCode from "./examples/controllable.marko?raw";

export default {
  title: "form input/evo-date-range-input",
  component: Component,
  args: {
    floatingLabel: "Purchase dates",
    a11yOpenPopoverText: "Open calendar",
    a11yStartText: "Start",
    a11yEndText: "End",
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
      control: "object",
      description:
        'The committed range as `{ from?, to? }`, each `YYYY-MM-DD` or `""` when that side is empty',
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
    startName: {
      type: "string",
      control: "text",
      description: "Form field name for the start date's `YYYY-MM-DD` value",
    },
    endName: {
      type: "string",
      control: "text",
      description: "Form field name for the end date's `YYYY-MM-DD` value",
    },
    a11yStartText: {
      type: { name: "string", required: true },
      control: "text",
      description: "Accessible name for the start date's input",
      table: { defaultValue: { summary: "Start" } },
    },
    a11yEndText: {
      type: { name: "string", required: true },
      control: "text",
      description: "Accessible name for the end date's input",
      table: { defaultValue: { summary: "End" } },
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
      description: "Closes the calendar after a complete range selection",
    },
    disabled: {
      type: "boolean",
      control: "boolean",
      description: "Disables both date fields and the calendar button",
    },
    readonly: {
      type: "boolean",
      control: "boolean",
      description: "Prevents typing and calendar selection",
    },
    invalid: {
      type: "boolean",
      control: "boolean",
      description:
        "Indicates a field-level error on both fields with red border",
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
        "Called with `(event, target, value, index)` when either date commits text (on blur or Enter) that cannot be parsed as a date (`index` 0 = start, 1 = end)",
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

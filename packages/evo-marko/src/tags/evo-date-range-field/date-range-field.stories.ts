import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import FloatingLabelTemplate from "./examples/floating-label.marko";
import FloatingLabelCode from "./examples/floating-label.marko?raw";
import WithErrorTemplate from "./examples/with-error.marko";
import WithErrorCode from "./examples/with-error.marko?raw";
import ControllableTemplate from "./examples/controllable.marko";
import ControllableCode from "./examples/controllable.marko?raw";

export default {
  title: "form input/evo-date-range-field",
  component: Component,
  args: {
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
    legend: {
      name: "@legend",
      control: false,
      description:
        'Names the two dates as a group, such as "Trip dates". Optional when the labels say enough on their own.',
    },
    label: {
      name: "@label",
      control: false,
      description:
        "Repeated: the start date's label, then the end date's. Use these or `floatingLabelStart` and `floatingLabelEnd`.",
    },
    floatingLabelStart: {
      type: "string",
      control: "text",
      description: "A label inside the start date's box.",
    },
    floatingLabelEnd: {
      type: "string",
      control: "text",
      description: "A label inside the end date's box.",
    },
    description: {
      name: "@description",
      control: false,
      description:
        "Replaces the format below both dates, which it receives as `format`. `a11yErrorText` makes it an error and also marks both dates invalid. Defaults to the format.",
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
    ["<div> attributes" as any]: {
      description:
        "All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through to the root element",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(DefaultTemplate, DefaultCode);
export const FloatingLabel = buildExtensionTemplate(
  FloatingLabelTemplate,
  FloatingLabelCode,
);
export const WithError = buildExtensionTemplate(
  WithErrorTemplate,
  WithErrorCode,
);
export const Controllable = buildExtensionTemplate(
  ControllableTemplate,
  ControllableCode,
  {
    a11yOpenPopoverText: "Open calendar",
  },
);

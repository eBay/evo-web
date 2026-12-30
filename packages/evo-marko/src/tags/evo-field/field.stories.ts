import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import WithDescriptionTemplate from "./examples/with-description.marko";
import WithDescriptionCode from "./examples/with-description.marko?raw";
import WithErrorTemplate from "./examples/with-error.marko";
import WithErrorCode from "./examples/with-error.marko?raw";
import FloatingLabelTemplate from "./examples/floating-label.marko";
import FloatingLabelCode from "./examples/floating-label.marko?raw";

export default {
  title: "form input/evo-field",
  component: Component,
  parameters: {
    docs: {
      description: {
        component: Readme,
      },
    },
  },
  argTypes: {
    layout: {
      control: "inline-radio",
      options: ["inline", "block"],
      description:
        "Renders an inline `<span>`, so fields sit side by side, or a block `<div>`.",
      table: { defaultValue: { summary: "inline" } },
    },
    controlId: {
      control: "text",
      description:
        "The control's `id`, passed to the body in `control`. Generated when omitted.",
    },
    required: {
      control: "boolean",
      description:
        "Adds an asterisk to the label and sets `required` in `control`.",
    },
    disabled: {
      control: "boolean",
      description: "Dims the label and sets `disabled` in `control`.",
    },
    label: {
      name: "@label",
      control: false,
      description:
        'The control\'s `<label>`. `position` puts it above the control (`"top"`, the default), before it (`"start"`), after it (`"end"`), or inside a textbox, raised once it has focus or a value (`"floating"`).',
    },
    description: {
      name: "@description",
      control: false,
      description:
        "Supporting or error text below the control. `a11yErrorText` makes it an error and names its icon. A nested `@end` sits at the end of the description row, such as a character count.",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(DefaultTemplate, DefaultCode);
export const WithDescription = buildExtensionTemplate(
  WithDescriptionTemplate,
  WithDescriptionCode,
);
export const WithError = buildExtensionTemplate(
  WithErrorTemplate,
  WithErrorCode,
);
export const FloatingLabel = buildExtensionTemplate(
  FloatingLabelTemplate,
  FloatingLabelCode,
);

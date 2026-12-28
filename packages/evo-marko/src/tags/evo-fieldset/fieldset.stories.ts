import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import WithDescriptionTemplate from "./examples/with-description.marko";
import WithDescriptionCode from "./examples/with-description.marko?raw";

export default {
  title: "form input/evo-fieldset",
  component: Component,
  parameters: {
    docs: {
      description: {
        component: Readme,
      },
    },
  },
  argTypes: {
    legend: {
      name: "@legend",
      control: false,
      description:
        "The group's `<legend>`, which names it. Omit it only when the controls' own labels make the group clear.",
    },
    description: {
      name: "@description",
      control: false,
      description:
        "Supporting or error text below the group. `a11yErrorText` makes it an error and names its icon.",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(DefaultTemplate, DefaultCode);
export const WithDescription = buildExtensionTemplate(
  WithDescriptionTemplate,
  WithDescriptionCode,
);

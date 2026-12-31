import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import Component, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultCode from "./examples/default.marko?raw";
import GeneralTemplate from "./examples/general.marko";
import GeneralCode from "./examples/general.marko?raw";

export default {
  title: "notices & tips/evo-inline-notice",
  component: Component,
  parameters: {
    docs: {
      description: {
        component: Readme,
      },
    },
  },
  argTypes: {
    status: {
      control: "select",
      options: ["attention", "confirmation", "information", "warning"],
      description:
        "Shows the status's icon and color. Leave it out for a general notice with no icon.",
    },
    a11yText: {
      control: "text",
      description:
        'Accessible name for the status icon, such as `"Attention"`. Required with `status`.',
    },
    ["<div> attributes" as any]: {
      description:
        "All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(DefaultTemplate, DefaultCode);
export const General = buildExtensionTemplate(GeneralTemplate, GeneralCode);

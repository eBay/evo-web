import { buildExtensionTemplate } from "../../common/storybook/utils";
import { type Meta } from "@storybook/marko";
import Readme from "./README.md";
import CarouselAutoplay, { type Input } from "./index.marko";
import DefaultTemplate from "./examples/default.marko";
import DefaultTemplateCode from "./examples/default.marko?raw";

export default {
  title: "navigation & disclosure/evo-autoplay-carousel",
  component: CarouselAutoplay,
  parameters: {
    docs: {
      description: {
        component: Readme,
      },
    },
  },

  argTypes: {
    a11yText: {
      type: { name: "string", required: true },
      control: "text",
      description:
        "The accessible name for the carousel. Pass `null` explicitly _only_ if alternative accessibility information is present",
      table: { category: "accessibility attributes" },
    },
    itemsPerSlide: {
      type: "number",
      control: "number",
      description:
        "How many items fill the view; each move goes by that many. A fraction sets how much of the next item peeks in",
      table: { defaultValue: { summary: "1" } },
    },
    gap: {
      control: "text",
      description:
        "Space between items, as a number of pixels or any CSS length",
      table: { defaultValue: { summary: "16px" } },
    },
    imageTreatment: {
      type: "string",
      options: ["none", "matte", "large"],
      control: "inline-radio",
      description:
        "Applies the image treatment styles, at the default or the large corner radius",
      table: { defaultValue: { summary: "none" } },
    },
    interval: {
      control: "number",
      description:
        "Milliseconds between moves, timed from the start of each. Holds still while hovered or focused from the keyboard, and starts paused for users who prefer reduced motion",
      table: { defaultValue: { summary: "4000" } },
    },
    paused: {
      controllable: true,
      type: "boolean",
      description: "Whether autoplay is paused",
      table: { defaultValue: { summary: "false" } },
    },
    index: {
      controllable: true,
      type: "number",
      control: "number",
      description:
        "Zero-based index of the first item wholly in view, reported once scrolling comes to rest. Setting it scrolls that item to the leading edge",
    },
    item: {
      description: "An item in the carousel",
      "@": {
        ["<li> attributes" as any]: {
          description:
            "All attributes and event handlers from [the native HTML `<li>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li) will be passed through",
        },
      },
    },
    previous: {
      description: "The control that scrolls backwards",
      "@": {
        a11yText: {
          type: "string",
          description: "Accessible label for the previous control",
          table: { defaultValue: { summary: "Previous slide" } },
        },
        ["<button> attributes" as any]: {
          description:
            "All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through",
        },
      },
    },
    next: {
      description: "The control that scrolls forwards",
      "@": {
        a11yText: {
          type: "string",
          description: "Accessible label for the next control",
          table: { defaultValue: { summary: "Next slide" } },
        },
        ["<button> attributes" as any]: {
          description:
            "All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through",
        },
      },
    },
    playback: {
      description: "The control that pauses and plays autoplay",
      "@": {
        a11yPlayText: {
          type: "string",
          description: "Accessible label while paused",
          table: { defaultValue: { summary: "Play carousel" } },
        },
        a11yPauseText: {
          type: "string",
          description: "Accessible label while playing",
          table: { defaultValue: { summary: "Pause carousel" } },
        },
        ["<button> attributes" as any]: {
          description:
            "All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through",
        },
      },
    },
    "aria-roledescription": {
      description: "a11y role description for the carousel",
      table: {
        defaultValue: { summary: "carousel" },
        category: "accessibility attributes",
      },
      control: "text",
    },
    ["<div> attributes" as any]: {
      description:
        "All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through",
    },
  },
} satisfies Meta<Input>;

export const Default = buildExtensionTemplate(
  DefaultTemplate,
  DefaultTemplateCode,
);

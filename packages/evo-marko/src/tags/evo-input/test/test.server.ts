import { describe, it } from "vitest";
import { composeStories } from "@storybook/marko";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import * as stories from "../input.stories";

const {
  Default,
  WithLabel,
  Disabled,
  WithPrefixIcon,
  WithBothIcons,
  WithPostfixIcon,
} = composeStories(stories);

describe("evo-input", () => {
  it("renders default input", async () => {
    await snapshotHTML(Default);
  });

  it("renders default input with an id", async () => {
    await snapshotHTML(Default, { id: "textbox-id" });
  });

  it("renders fluid input", async () => {
    await snapshotHTML(Default, { fluid: true });
  });

  it("renders a disabled input", async () => {
    await snapshotHTML(Disabled);
  });

  it("renders an input with invalid/error state", async () => {
    await snapshotHTML(Default, { invalid: true });
  });

  it("renders an input with external label", async () => {
    await snapshotHTML(WithLabel);
  });

  it("renders an input with prefix icon", async () => {
    await snapshotHTML(WithPrefixIcon);
  });

  it("renders an input with postfix icon", async () => {
    await snapshotHTML(WithPostfixIcon);
  });

  it("renders an input with postfix icon button", async () => {
    await snapshotHTML(WithBothIcons);
  });
});

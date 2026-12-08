import { it } from "vitest";
import { composeStories } from "@storybook/marko";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import * as stories from "../link-button.stories";
const { Default } = composeStories(stories);

it("renders defaults", async () => {
  await snapshotHTML(Default);
});

it("renders disabled", async () => {
  await snapshotHTML(Default, { disabled: true });
});

it("renders submit type", async () => {
  await snapshotHTML(Default, { type: "submit" });
});

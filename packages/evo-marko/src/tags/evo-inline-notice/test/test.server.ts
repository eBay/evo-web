import { describe, it, expect } from "vitest";
import { cleanup, render } from "@marko/testing-library";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import { composeStories } from "@storybook/marko";
import * as stories from "../inline-notice.stories";
const { Default, General } = composeStories(stories);

describe("evo-inline-notice", () => {
  it("renders a status notice", async () => {
    await snapshotHTML(Default);
  });

  it("renders a general notice", async () => {
    await snapshotHTML(General);
  });

  it("names its status icon", async () => {
    for (const status of [
      "attention",
      "confirmation",
      "information",
      "warning",
    ] as const) {
      const { getByRole, container } = await render(Default, {
        status,
        a11yText: status,
      });
      expect(getByRole("img", { name: status })).toBeTruthy();
      expect(container.firstElementChild!.className).toBe(
        `inline-notice inline-notice--${status}`,
      );
      cleanup();
    }
  });

  it("has no icon without a status", async () => {
    const { queryByRole } = await render(General);
    expect(queryByRole("img")).toBeNull();
  });
});

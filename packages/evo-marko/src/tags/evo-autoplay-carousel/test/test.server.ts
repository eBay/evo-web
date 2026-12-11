import { describe, it, expect } from "vitest";
import { render } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import * as stories from "../autoplay-carousel.stories";
const { Default } = composeStories(stories);

describe("evo-autoplay-carousel", () => {
  it("renders an autoplaying carousel", async () => {
    await snapshotHTML(Default);
  });

  it("peeks only at a fraction it is given", async () => {
    const style = async (input: Record<string, unknown>) =>
      (await render(Default, input)).container
        .querySelector(".carousel")
        ?.getAttribute("style");

    expect(await style({})).toBe("--carousel-items-in-view: 1");
    expect(await style({ itemsPerSlide: 2.5 })).toBe(
      "--carousel-items-in-view: 2.5",
    );
  });
});

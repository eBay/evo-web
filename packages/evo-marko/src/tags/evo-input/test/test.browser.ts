import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { composeStories } from "@storybook/marko";
import { render, fireEvent, cleanup } from "@marko/testing-library";
import * as stories from "../input.stories";

const { WithBothIcons: BothIcons } = composeStories(stories);

afterEach(cleanup);

let component: Awaited<ReturnType<typeof render>>;

describe.skip("when the component has a postfix button", () => {
  beforeEach(async () => {
    component = await render(BothIcons);
    await fireEvent.click(component.getByLabelText("Clear"));
  });

  it("it should trigger a postfix click event", () => {
    expect(component.emitted("button-click")).has.length(1);
  });
});

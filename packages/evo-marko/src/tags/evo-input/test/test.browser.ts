import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { composeStories } from "@storybook/marko";
import { render, fireEvent, cleanup } from "@marko/testing-library";
import template from "../index.marko";
import * as stories from "../input.stories";

const {
  Default: Isolated,
  FloatingLabel,
  WithBothIcons: BothIcons,
} = composeStories(stories);

const floatingLabel = "Email address";

afterEach(cleanup);

let component: Awaited<ReturnType<typeof render>>;

describe("given an input with floating label and no value", () => {
  beforeEach(async () => {
    component = await render(FloatingLabel, { value: "" });
  });

  it("then component is wrapped into floating label element", () => {
    expect(component.container.firstElementChild).toHaveClass("floating-label");
  });

  it("then is showing the label inline", async () => {
    expect(component.getByText(floatingLabel)).toHaveClass(
      "floating-label__label--inline",
    );
  });

  describe("when the input is focused", () => {
    beforeEach(async () => {
      await fireEvent.focus(component.getByRole("textbox"));
    });

    it("then it is not showing the label inline", () => {
      expect(component.getByText(floatingLabel)).not.toHaveClass(
        "floating-label__label--inline",
      );
    });

    describe("when the input is blurred", () => {
      beforeEach(async () => {
        await fireEvent.blur(component.getByRole("textbox"));
      });

      it("then is showing the label inline", () => {
        expect(component.getByText(floatingLabel)).toHaveClass(
          "floating-label__label--inline",
        );
      });
    });
  });

  describe("when the component is updated/re-rendered", () => {
    beforeEach(async () => {
      await component.rerender();
    });

    it("it should send a floating label init event", () => {
      expect(component.emitted("floating-label-init")).has.length(1);
    });
  });
});

describe.skip("when the component has a postfix button", () => {
  beforeEach(async () => {
    component = await render(BothIcons);
    await fireEvent.click(component.getByLabelText("Clear"));
  });

  it("it should trigger a postfix click event", () => {
    expect(component.emitted("button-click")).has.length(1);
  });
});

describe("given an input with its own description and postfix text", () => {
  it("then it is described by both", async () => {
    component = await render(template, {
      "aria-describedby": "help",
      postfixText: { id: "ignored" },
    });
    expect(
      component.getByRole("textbox").getAttribute("aria-describedby"),
    ).toMatch(/^help \S+$/);
  });
});

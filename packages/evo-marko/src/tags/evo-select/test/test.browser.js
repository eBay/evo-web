import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { render, fireEvent, cleanup } from "@marko/testing-library";
import template from "../index.marko";
import * as mock from "./mock";

afterEach(cleanup);

/** @type import("@marko/testing-library").RenderResult */
let component;

describe("given the select with 3 options", () => {
  const input = mock.basic3Options;
  beforeEach(async () => {
    component = await render(template, input);
  });

  it("then the first option should be selected", () => {
    component.getAllByRole("option").forEach((optionEl, i) => {
      expect(optionEl).has.property("selected", i === 0);
    });
  });

  describe("when the index is set through dom change event", () => {
    beforeEach(async () => {
      const combobox = component.getByRole("combobox");
      combobox.selectedIndex = 1;
      await fireEvent.change(combobox);
    });

    it.skip("then it emits the change event with the correct data", () => {
      // Marko 6: migrate to `vi.fn()` spy on the `onChange` handler prop.
      const changeEvents = component.emitted("change");
      expect(changeEvents).has.length(1);

      const [[eventArg]] = changeEvents;
      expect(eventArg).has.property("index", 1);
      expect(eventArg)
        .has.property("selected")
        .deep.equal([input.option[1].value]);
    });
  });
});

import { describe, it, expect } from "vitest";
import { render } from "@marko/testing-library";
import { testPassThroughAttributes } from "../../../common/test-utils/server";
import { prettyNormalizedDOM } from "../../../common/test-utils/snapshots";
import template from "../index.marko";
import * as mock from "./mock";

describe("select", () => {
  it("renders basic version", async () => {
    const input = mock.basic3Options;
    const { getByRole, getAllByRole } = await render(template, input);
    const rootElement = getByRole("combobox").parentElement;
    const optionEls = getAllByRole("option");

    expect(prettyNormalizedDOM(rootElement)).toMatchSnapshot();
    expect(prettyNormalizedDOM(rootElement)).toMatchSnapshot();

    expect(prettyNormalizedDOM(optionEls)).toMatchSnapshot();
    input.option.forEach((option, i) => {
      const optionEl = optionEls[i];
      expect(prettyNormalizedDOM(optionEl)).toMatchSnapshot();
      expect(prettyNormalizedDOM(optionEl)).toMatchSnapshot();
      expect(prettyNormalizedDOM(optionEl)).toMatchSnapshot();
    });
  });

  it("renders empty", async () => {
    const input = mock.basic0Options;
    const { queryAllByRole } = await render(template, input);
    expect(prettyNormalizedDOM(queryAllByRole("combobox"))).toMatchSnapshot();
    expect(prettyNormalizedDOM(queryAllByRole("option"))).toMatchSnapshot();
  });

  it("renders with second item selected", async () => {
    const input = mock.basic3Options1Selected;
    const { getAllByRole } = await render(template, input);
    getAllByRole("option").forEach((optionEl) => {
      expect(prettyNormalizedDOM(optionEl)).toMatchSnapshot();
    });
  });

  it("renders with borderless=true", async () => {
    const input = mock.Borderless_3Options;
    const { getByRole } = await render(template, input);
    expect(prettyNormalizedDOM(getByRole("combobox"))).toMatchSnapshot();
  });

  testPassThroughAttributes(template, {
    getClassAndStyleEl(component) {
      return component.getByRole("combobox").parentElement;
    },
  });
});

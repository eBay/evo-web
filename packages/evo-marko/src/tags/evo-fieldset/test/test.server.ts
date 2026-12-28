import { it, expect } from "vitest";
import { render } from "@marko/testing-library";
import Default from "../examples/default.marko";
import WithDescription from "../examples/with-description.marko";

it("names the group with its legend", async () => {
  const { getByRole } = await render(Default);
  expect(getByRole("group", { name: "Choose an Option" })).toBeTruthy();
});

it("describes the group", async () => {
  const { getByRole, getByText } = await render(WithDescription);
  const { id } = getByText("You can change this later.").closest(
    ".field__description",
  )!;
  expect(getByRole("group").getAttribute("aria-describedby")).toBe(id);
});

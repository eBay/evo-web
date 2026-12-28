import { afterEach, beforeAll, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@marko/testing-library";
import WithError from "../examples/with-error.marko";
import FloatingLabel from "../examples/floating-label.marko";
import FloatingLabelSelect from "../examples/floating-label-select.marko";
import FloatingLabelTextarea from "../examples/floating-label-textarea.marko";
import PlaceholderBeforeControl from "./placeholder-before-control.marko";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = "* { transition: none !important; }";
  document.head.append(style);
});

afterEach(cleanup);

it("names an error in its control's description", async () => {
  const { getByRole } = await render(WithError);
  expect(getByRole("textbox")).toHaveAccessibleDescription(
    "Error Enter a valid email address.",
  );
});

it("floats its label once the control has focus or a value", async () => {
  const { getByLabelText, getByText } = await render(FloatingLabel);
  const input = getByLabelText("Email address") as HTMLInputElement;
  const scale = () =>
    new DOMMatrix(getComputedStyle(getByText("Email address")).transform).a;

  expect(scale()).toBe(1);
  input.focus();
  expect(scale()).toBe(0.75);
  await fireEvent.input(input, { target: { value: "buyer@ebay.com" } });
  input.blur();
  expect(scale()).toBe(0.75);
});

it("floats a textarea's label once it has a value", async () => {
  const { getByLabelText, getByText } = await render(FloatingLabelTextarea);
  const scale = () =>
    new DOMMatrix(getComputedStyle(getByText("Item description")).transform).a;

  expect(scale()).toBe(1);
  await fireEvent.input(getByLabelText("Item description"), {
    target: { value: "Barely used" },
  });
  expect(scale()).toBe(0.75);
});

it("floats a select's label once it has a value", async () => {
  const { getByLabelText, getByText } = await render(FloatingLabelSelect);
  const scale = () =>
    new DOMMatrix(getComputedStyle(getByText("Condition")).transform).a;

  expect(scale()).toBe(1);
  await fireEvent.change(getByLabelText("Condition"), {
    target: { value: "used" },
  });
  expect(scale()).toBe(0.75);
});

it("keeps a placeholder set before the control when the label isn't floating", async () => {
  const { getByLabelText } = await render(PlaceholderBeforeControl);
  expect(getByLabelText("Search")).toHaveAttribute(
    "placeholder",
    "Search for anything",
  );
});

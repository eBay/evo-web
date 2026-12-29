import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import { createRef } from "react";
import { EvoFloatingLabel, EvoLabel } from "../../field";
import { EvoTextarea } from "../textarea";

describe("evo-textarea", () => {
  let user: ReturnType<typeof userEvent.setup>;

  beforeEach(() => {
    user = userEvent.setup();
  });

  afterEach(() => {
    user.cleanup();
  });

  it("passes native change events through", async () => {
    const onChange = vi.fn();
    const screen = await render(
      <EvoTextarea aria-label="Description" onChange={onChange} />,
    );

    await user.type(
      screen.getByRole("textbox", { name: "Description" }),
      "Details",
    );

    expect(onChange).toHaveBeenCalledTimes(7);
  });

  it("applies textarea states to the Skin wrapper and control", async () => {
    const screen = await render(
      <EvoTextarea aria-label="Description" fluid inputSize="large" invalid />,
    );
    const textarea = screen.getByRole("textbox", { name: "Description" });
    const wrapper = textarea.element().closest(".textbox");

    await expect.element(textarea).toHaveAttribute("aria-invalid", "true");
    expect(wrapper).toHaveClass(
      "textbox--fluid",
      "textbox--large",
      "textbox--invalid",
    );
  });

  it("takes its name and a blank placeholder from EvoFloatingLabel", async () => {
    const screen = await render(
      <EvoFloatingLabel>
        <EvoLabel htmlFor="description">Description</EvoLabel>
        <EvoTextarea id="description" />
      </EvoFloatingLabel>,
    );

    await expect
      .element(screen.getByRole("textbox", { name: "Description" }))
      .toHaveAttribute("placeholder", " ");
  });

  it("forwards ref to the native textarea", async () => {
    const ref = createRef<HTMLTextAreaElement>();
    await render(<EvoTextarea aria-label="Description" ref={ref} />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });
});

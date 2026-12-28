import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { composeStories } from "@storybook/marko";
import { cleanup, fireEvent, render } from "@marko/testing-library";
import * as stories from "../date-field.stories";

const { Default, WithError } = composeStories(stories);

afterEach(cleanup);

let component: Awaited<ReturnType<typeof render>>;

describe("evo-date-field", () => {
  const onInvalidDate = vi.fn();

  beforeEach(async () => {
    onInvalidDate.mockReset();
    component = await render(Default, {
      locale: "en-US",
      onInvalidDate,
    });
  });

  it("commits a parsed date on change and reports text that isn't one", async () => {
    const textbox = component.getByRole("textbox") as HTMLInputElement;
    await fireEvent.input(textbox, { target: { value: "12-8" } });
    expect(textbox.value).toBe("12-8");

    await fireEvent.input(textbox, { target: { value: "12-8-24" } });
    await fireEvent.change(textbox);
    expect(textbox.value).toBe("12/08/2024");
    expect(textbox).not.toHaveAttribute("aria-invalid");
    expect(onInvalidDate).not.toHaveBeenCalled();

    await fireEvent.input(textbox, { target: { value: "99/99/9999" } });
    await fireEvent.change(textbox);
    expect(textbox.value).toBe("99/99/9999");
    expect(textbox).not.toHaveAttribute("aria-invalid");
    expect(onInvalidDate).toHaveBeenCalledWith(
      expect.anything(),
      expect.anything(),
      "99/99/9999",
      0,
    );
  });

  it("adds and deletes separators while typing", async () => {
    const textbox = component.getByRole("textbox") as HTMLInputElement;
    expect(textbox.inputMode).toBe("numeric");
    await userEvent.type(textbox, "12082024");
    expect(textbox.value).toBe("12/08/2024");
    textbox.setSelectionRange(3, 3);
    await userEvent.keyboard("{Backspace}");
    expect(textbox.value).toBe("1/08/2024");
  });

  it("is named by its label and described by the format", async () => {
    const textbox = component.getByRole("textbox");
    expect(textbox).toHaveAccessibleName("Purchase date");
    expect(textbox).toHaveAccessibleDescription("MM/DD/YYYY");
  });

  it("shows a description in place of the format", async () => {
    cleanup();
    component = await render(WithError, { locale: "en-US" });
    const textbox = component.getByRole("textbox");
    expect(textbox).toHaveAccessibleDescription(
      "Error Enter a date after today, as MM/DD/YYYY.",
    );
    expect(textbox).toHaveAttribute("aria-invalid", "true");
  });

  it("replaces typed text with a date picked from the calendar for good", async () => {
    const textbox = component.getByRole("textbox") as HTMLInputElement;
    const pick = async (i: number) => {
      await fireEvent.click(
        component.getByRole("button", { name: "Open calendar" }),
      );
      const days = component.container.querySelectorAll<HTMLElement>(
        ".date-textbox__popover td button:not([disabled])",
      );
      await fireEvent.click(days[i]);
    };
    await pick(0);
    const first = textbox.value;
    await fireEvent.input(textbox, { target: { value: "99/99/9999" } });
    await fireEvent.change(textbox);

    await pick(1);
    expect(textbox.value).not.toBe("99/99/9999");
    await pick(0);
    expect(textbox.value).toBe(first);
  });

  it("opens and closes the calendar popover", async () => {
    const trigger = component.getByRole("button", { name: "Open calendar" });
    const root = component.container.querySelector(
      ".date-textbox",
    ) as HTMLElement;
    const popover = component.container.querySelector(
      ".date-textbox__popover",
    ) as HTMLElement;
    expect(popover.hidden).toBe(true);
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await fireEvent.click(trigger);
    expect(popover.hidden).toBe(false);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", popover.id);

    await fireEvent.pointerDown(popover.querySelector("caption") as Element);
    expect(popover.hidden).toBe(false);
    await fireEvent.pointerDown(document.body);
    expect(popover.hidden).toBe(true);

    await fireEvent.click(trigger);
    await fireEvent.keyDown(root, { key: "Escape" });
    expect(popover.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it("closes the calendar popover when focus leaves the component", async () => {
    const trigger = component.getByRole("button", { name: "Open calendar" });
    const textbox = component.getByRole("textbox") as HTMLInputElement;
    const popover = component.container.querySelector(
      ".date-textbox__popover",
    ) as HTMLElement;

    await fireEvent.click(trigger);
    expect(popover.hidden).toBe(false);

    await fireEvent.focusOut(trigger, { relatedTarget: textbox });
    expect(popover.hidden).toBe(false);

    const outside = document.createElement("button");
    document.body.appendChild(outside);
    try {
      await fireEvent.focusOut(trigger, { relatedTarget: outside });
      expect(popover.hidden).toBe(true);
    } finally {
      outside.remove();
    }
  });

  it("disables the field, calendar trigger and form value when disabled", async () => {
    component = await render(Default, {
      locale: "en-US",
      disabled: true,
      name: "purchase",
      value: "2024-12-08",
    });
    expect(component.getByRole("textbox")).toBeDisabled();
    expect(
      component.getByRole("button", { name: "Open calendar" }),
    ).toBeDisabled();
    expect(
      component.container.querySelector("input[type=hidden]"),
    ).toBeDisabled();
  });

  it("disables the calendar trigger when readonly", async () => {
    component = await render(Default, { locale: "en-US", readonly: true });
    expect(component.getByRole("textbox")).toHaveAttribute("readonly");
    expect(
      component.getByRole("button", { name: "Open calendar" }),
    ).toBeDisabled();
  });

  describe("in a form", () => {
    let form: HTMLFormElement;
    let textbox: HTMLInputElement;
    const submitted = vi.fn();

    beforeEach(async () => {
      submitted.mockReset();
      component = await render(Default, {
        locale: "en-US",
        name: "purchase",
        value: "2024-12-08",
        onInvalidDate,
      });
      form = document.createElement("form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        submitted(Object.fromEntries(new FormData(form)));
      });
      document.body.append(form);
      form.append(component.container.querySelector(".date-textbox")!);
      textbox = form.querySelector(".textbox__control")!;
    });

    afterEach(() => form.remove());

    it("submits an empty date instead of the old one when the text is invalid", async () => {
      await userEvent.fill(textbox, "99/99/9999");
      await userEvent.keyboard("{Enter}");
      expect(submitted).toHaveBeenLastCalledWith({ purchase: "" });

      await userEvent.fill(textbox, "12/25/2024");
      await userEvent.keyboard("{Enter}");
      expect(submitted).toHaveBeenLastCalledWith({ purchase: "2024-12-25" });

      const button = document.createElement("button");
      button.textContent = "Submit";
      form.append(button);
      await userEvent.fill(textbox, "99/99/9999");
      await userEvent.click(button);
      expect(submitted).toHaveBeenCalledTimes(3);
      expect(submitted).toHaveBeenLastCalledWith({ purchase: "" });
      expect(textbox.value).toBe("99/99/9999");
      expect(Object.fromEntries(new FormData(form))).toEqual({ purchase: "" });
    });

    it("goes back to its first date when the form resets", async () => {
      await userEvent.fill(textbox, "12/25/2024");
      await userEvent.keyboard("{Enter}");
      form.reset();
      await expect.poll(() => textbox.value).toBe("12/08/2024");
      expect(Object.fromEntries(new FormData(form))).toEqual({
        purchase: "2024-12-08",
      });
    });
  });
});

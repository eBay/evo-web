import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { composeStories } from "@storybook/marko";
import { cleanup, fireEvent, render } from "@marko/testing-library";
import * as stories from "../date-range-field.stories";

const { Default } = composeStories(stories);

afterEach(cleanup);

let component: Awaited<ReturnType<typeof render>>;

describe("evo-date-range-field", () => {
  const valueChange = vi.fn();
  const onInvalidDate = vi.fn();

  beforeEach(async () => {
    valueChange.mockReset();
    onInvalidDate.mockReset();
    component = await render(Default, {
      locale: "en-US",
      valueChange,
      onInvalidDate,
    });
  });

  it("labels each date inside a named group", async () => {
    const group = component.getByRole("group", { name: "Trip dates" });
    const [start, end] = component.getAllByRole("textbox");
    expect(group).toContainElement(start);
    expect(group).toContainElement(end);
    expect(start).toHaveAccessibleName("Check-in");
    expect(end).toHaveAccessibleName("Check-out");
    expect(group).toHaveAccessibleDescription("MM/DD/YYYY");
  });

  it("submits only the ISO dates", async () => {
    cleanup();
    component = await render(Default, {
      locale: "en-US",
      startName: "from",
      endName: "to",
    });
    const form = document.createElement("form");
    document.body.append(form);
    form.append(component.container.querySelector(".date-textbox")!);
    const start = form.querySelector<HTMLInputElement>(".textbox__control")!;

    await fireEvent.input(start, { target: { value: "12/08/2024" } });
    await fireEvent.change(start);
    expect([...new FormData(form)]).toEqual([
      ["from", "2024-12-08"],
      ["to", ""],
    ]);
    form.remove();
  });

  it("commits each field to its side of the range", async () => {
    const [start, end] = component.getAllByRole(
      "textbox",
    ) as HTMLInputElement[];
    await fireEvent.input(start, { target: { value: "12/08/2024" } });
    await fireEvent.change(start);
    expect(valueChange).toHaveBeenCalledWith({
      from: "2024-12-08",
      to: undefined,
    });

    await fireEvent.input(end, { target: { value: "99/99/9999" } });
    await fireEvent.change(end);
    expect(onInvalidDate).toHaveBeenCalledWith(
      expect.anything(),
      expect.anything(),
      "99/99/9999",
      1,
    );
  });

  it("drops invalid typed text once the calendar sets that date", async () => {
    component = await render(Default, { locale: "en-US" });
    const [, end] = component.getAllByRole("textbox") as HTMLInputElement[];
    await fireEvent.input(end, { target: { value: "99/99/9999" } });
    await fireEvent.change(end);
    await fireEvent.click(
      component.getByRole("button", { name: "Open calendar" }),
    );
    const days = () =>
      component.container.querySelectorAll<HTMLElement>(
        ".date-textbox__popover td button:not([disabled])",
      );
    await fireEvent.click(days()[0]);
    await fireEvent.click(days()[3]);
    await fireEvent.click(days()[5]);
    expect(end.value).toBe("");
  });
});

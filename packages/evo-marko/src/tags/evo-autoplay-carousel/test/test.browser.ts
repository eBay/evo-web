import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { render, cleanup, fireEvent } from "@marko/testing-library";
import { composeStories } from "@storybook/marko";
import { page, userEvent } from "vitest/browser";
import * as stories from "../autoplay-carousel.stories";
const { Default } = composeStories(stories);

afterEach(cleanup);

let component: Awaited<ReturnType<typeof render>>;

const root = () =>
  component.container.querySelector(".carousel") as HTMLElement;
const list = () =>
  component.container.querySelector(".carousel__list") as HTMLElement;
const items = () =>
  Array.from(list().querySelectorAll(":scope > li")) as HTMLElement[];
const control = (direction: "prev" | "next") =>
  component.container.querySelector(
    `.carousel__control--${direction}`,
  ) as HTMLElement;
const playback = () =>
  component.container.querySelector(".carousel__playback") as HTMLElement;
const disabled = (direction: "prev" | "next") =>
  control(direction).getAttribute("aria-disabled") === "true";

const leading = () => {
  const bounds = list().getBoundingClientRect();
  return items().findIndex(
    (item) => Math.abs(item.getBoundingClientRect().left - bounds.left) < 1,
  );
};
const reachable = () => items().flatMap((item, i) => (item.inert ? [] : [i]));
const inView = () => {
  const box = list().getBoundingClientRect();
  return items().flatMap((item, i) => {
    const rect = item.getBoundingClientRect();
    return rect.right > box.left + 1 && rect.left < box.right - 1 ? [i] : [];
  });
};
const reordered = () => items().some((item) => item.style.order);

const settles = () =>
  vi.waitFor(
    () => {
      const before = list().scrollLeft;
      return new Promise((resolve, reject) =>
        setTimeout(
          () => (list().scrollLeft === before ? resolve(true) : reject()),
          150,
        ),
      );
    },
    { timeout: 3000 },
  );

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
// userEvent.unhover hovers the middle of <body>, which can be over a carousel.
const pointerAway = () =>
  userEvent.hover(document.body, { position: { x: 0, y: 0 } });

describe("evo-autoplay-carousel", () => {
  beforeEach(async () => {
    component = await render(Default, { interval: 1000 });
    await settles();
  });

  it("should put its playback control at the trailing corner", async () => {
    component = await render(Default, { interval: 1000, dir: "rtl" });
    const box = root().getBoundingClientRect();
    const rect = playback().getBoundingClientRect();
    expect(rect.left - box.left).toBeLessThan(box.right - rect.right);
  });

  it("should scroll without a scrollbar or room for one", () => {
    const style = getComputedStyle(list());
    expect(root().classList).toContain("carousel__autoplay");
    expect(style.overflowX).toBe("auto");
    expect(style.scrollbarWidth).toBe("none");
    expect(style.paddingBottom).toBe("0px");
  });

  it("should put its playback control first", () => {
    expect(root().querySelector("button")).toBe(playback());
    expect(playback().getAttribute("aria-label")).toBe("Pause carousel");
    expect(list().getAttribute("aria-live")).toBe("off");
    expect(disabled("prev")).toBe(false);
  });

  it("should wrap round to the first slide without passing the others", async () => {
    await vi.waitFor(() => expect(leading()).toBe(3), { timeout: 6000 });
    const passed = new Set<number>();
    list().addEventListener("scroll", () =>
      inView().forEach((i) => passed.add(i)),
    );

    await vi.waitFor(
      () => {
        expect(leading()).toBe(0);
        expect(reachable()).toEqual([0]);
        expect(reordered()).toBe(false);
        expect(list().scrollLeft).toBe(0);
      },
      { timeout: 3000 },
    );
    expect([...passed].sort()).toEqual([0, 3]);
  });

  it("should wrap round to the last slide going back from the first", async () => {
    await userEvent.hover(root());
    const passed = new Set<number>();
    list().addEventListener("scroll", () =>
      inView().forEach((i) => passed.add(i)),
    );

    control("prev").click();
    await settles();
    expect(leading()).toBe(3);
    expect(reachable()).toEqual([3]);
    expect(reordered()).toBe(false);
    expect([...passed].sort()).toEqual([0, 3]);
  });

  it("should go round on presses that arrive mid-move", async () => {
    await userEvent.hover(root());

    for (let i = 0; i < 8; i++) {
      control("next").click();
      await wait(120);
    }
    await settles();
    expect(leading()).toBe(0);
    expect(reachable()).toEqual([0]);
    expect(reordered()).toBe(false);

    for (let i = 0; i < 5; i++) {
      control("prev").click();
      await wait(120);
    }
    await settles();
    expect(leading()).toBe(3);
    expect(reordered()).toBe(false);
  });

  it("should wrap round from a view that ends on a peek", async () => {
    component = await render(Default, { interval: 1000, itemsPerSlide: 1.5 });
    await settles();
    await userEvent.hover(root());
    for (let i = 0; i < 3; i++) {
      control("next").click();
      await settles();
    }
    expect(reachable()).toEqual([3]);

    control("next").click();
    await settles();
    expect(leading()).toBe(0);
    expect(reordered()).toBe(false);
  });

  it("should rewind when there is too little to wrap onto", async () => {
    component = await render(Default, { interval: 1000, itemsPerSlide: 3 });
    await settles();
    await userEvent.hover(root());

    control("next").click();
    await settles();
    expect(reachable()).toEqual([1, 2, 3]);

    control("next").click();
    await settles();
    expect(reachable()).toEqual([0, 1, 2]);
    expect(reordered()).toBe(false);
  });

  it("should time each move from when the last one started", async () => {
    const landed: number[] = [];
    component = await render(Default, {
      interval: 1000,
      indexChange: () => landed.push(performance.now()),
    });
    await pointerAway();

    await vi.waitFor(() => expect(landed.length).toBeGreaterThan(2), {
      timeout: 5000,
    });
    landed.slice(1).forEach((time, i) => {
      expect(time - landed[i]).toBeGreaterThan(900);
      expect(time - landed[i]).toBeLessThan(1300);
    });
  });

  it("should wait a whole interval once a swipe lands", async () => {
    component = await render(Default, { interval: 1000 });
    await pointerAway();
    await wait(400);

    const swiped = performance.now();
    await fireEvent.pointerDown(list());
    list().scrollTo({ left: items()[2].offsetLeft, behavior: "instant" });
    await settles();
    const left = list().scrollLeft;
    await vi.waitFor(() => expect(list().scrollLeft).not.toBe(left), {
      timeout: 3000,
    });
    expect(performance.now() - swiped).toBeGreaterThan(900);
  });

  it("should hold still while the pointer is over it", async () => {
    await userEvent.hover(root());
    await wait(1000);
    expect(leading()).toBe(0);

    await pointerAway();
    await vi.waitFor(() => expect(leading()).toBe(1), { timeout: 3000 });
  });

  it("should hold still while focus is in it, except on playback", async () => {
    control("next").focus();
    await wait(1000);
    expect(list().scrollLeft).toBe(0);

    playback().focus();
    await vi.waitFor(() => expect(leading()).toBe(1), { timeout: 3000 });
  });

  it("should carry on once the pointer leaves a paddle it clicked", async () => {
    await page.viewport(1024, 768);
    await userEvent.hover(root());
    await userEvent.click(control("next"));
    await settles();
    const at = leading();

    await pointerAway();
    await vi.waitFor(() => expect(leading()).not.toBe(at), { timeout: 3000 });
  });

  it("should pause and play from its playback control", async () => {
    await fireEvent.click(playback());
    expect(playback().getAttribute("aria-label")).toBe("Play carousel");
    expect(component.getByText("The carousel is paused.")).toBeTruthy();
    await wait(1000);
    expect(list().scrollLeft).toBe(0);

    await fireEvent.click(playback());
    expect(playback().getAttribute("aria-label")).toBe("Pause carousel");
    await vi.waitFor(() => expect(leading()).toBe(1), { timeout: 3000 });
  });
});

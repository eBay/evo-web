// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { EvoCalendar } from "../../calendar";
import {
  CASES,
  cleanup,
  hydrateInTimeZone,
} from "../../../utils/test/hydrate-in-time-zone";

afterEach(cleanup);

it.each(CASES)(
  "rendered in %s, marks the user's today in %s at %s",
  async (serverZone, userZone, now, month, day) => {
    const { container, errors } = await hydrateInTimeZone(
      <EvoCalendar selectMode="day" />,
      serverZone,
      userZone,
      now,
    );

    expect(errors).toEqual([]);
    expect(container.querySelector("caption")?.textContent).toBe(month);
    const today = container.querySelector('[aria-current="date"]');
    expect(today?.textContent).toBe(day);
    expect(today?.hasAttribute("tabindex")).toBe(false);
  },
);

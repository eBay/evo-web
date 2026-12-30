// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it } from "vitest";
import { act } from "react";
import { EvoDateInput, EvoDateInputCalendarPopover } from "../../index";
import {
  CASES,
  cleanup,
  hydrateInTimeZone,
} from "../../../utils/test/hydrate-in-time-zone";

beforeEach(() => {
  window.matchMedia ??= () =>
    ({
      matches: false,
      addEventListener() {},
      removeEventListener() {},
    }) as never;
});
afterEach(cleanup);

it.each(CASES)(
  "rendered in %s, opens on the user's month in %s at %s",
  async (serverZone, userZone, now, month) => {
    const { container, errors } = await hydrateInTimeZone(
      <EvoDateInput a11yOpenPopoverText="open calendar">
        <EvoDateInputCalendarPopover
          a11yNavigateText={(name, direction) => `${direction} ${name}`}
        />
      </EvoDateInput>,
      serverZone,
      userZone,
      now,
    );

    expect(errors).toEqual([]);
    await act(async () =>
      container
        .querySelector<HTMLButtonElement>('[aria-label="open calendar"]')!
        .click(),
    );
    expect(container.querySelector("caption")?.textContent).toBe(month);
  },
);

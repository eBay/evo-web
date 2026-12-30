import { describe, expect, it, vi } from "vitest";
import { render } from "@marko/testing-library";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import template from "../index.marko";

describe("evo-calendar SSR", () => {
  it("renders default non-interactive calendar", async () => {
    vi.useFakeTimers({ now: new Date(2026, 5, 4, 12), toFake: ["Date"] });
    try {
      await snapshotHTML(template);
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders with today pinned", async () => {
    await snapshotHTML(template, { today: "2025-01-15" });
  });

  it("renders interactive mode with selectMode=day", async () => {
    await snapshotHTML(template, {
      selectMode: "day",
      today: "2025-01-15",
    });
  });

  it("renders with a selected date", async () => {
    await snapshotHTML(template, {
      selectMode: "day",
      today: "2025-01-15",
      selected: "2025-01-10",
    });
  });

  it("renders with a selected range", async () => {
    await snapshotHTML(template, {
      selectMode: "range",
      today: "2025-01-15",
      selected: { from: "2025-01-05", to: "2025-01-12" },
    });
  });

  it("renders with disabled dates", async () => {
    await snapshotHTML(template, {
      selectMode: "day",
      today: "2025-01-15",
      disable: { before: "2025-01-05", after: "2025-01-25" },
    });
  });

  it("renders multi-month view", async () => {
    await snapshotHTML(template, {
      today: "2025-01-15",
      visibleMonthCount: 2,
    });
  });
});

// Instants when each time zone's date differs from UTC's
it.each([
  ["America/Los_Angeles", "2027-01-01T02:00:00Z", "December 2026", "31"],
  ["Pacific/Kiritimati", "2026-12-31T12:00:00Z", "January 2027", "1"],
])("marks the local today in %s at %s", async (timeZone, now, month, day) => {
  const realTimeZone = process.env.TZ;
  process.env.TZ = timeZone;
  vi.useFakeTimers({ now: Date.parse(now), toFake: ["Date"] });
  try {
    const { container } = await render(template, { selectMode: "day" });
    expect(container.querySelector("caption")?.textContent).toBe(month);
    expect(container.querySelector('[aria-current="date"]')?.textContent).toBe(
      day,
    );
  } finally {
    if (realTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = realTimeZone;
    vi.useRealTimers();
  }
});

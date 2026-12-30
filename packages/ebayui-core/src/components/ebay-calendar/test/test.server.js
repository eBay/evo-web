import { describe, it, expect, vi } from "vitest";

import { render } from "@marko/testing-library";
import template from "../index.marko";

describe("given disableAfter is the first day of the current month", () => {
    it("keeps the view on the month containing the last selectable day", async () => {
        const { getAllByRole } = await render(template, {
            navigable: true,
            todayISO: "2025-01-02",
            disableAfter: "2025-01-01",
            locale: "en-US",
        });

        expect(
            getAllByRole("heading").map((heading) => heading.textContent),
        ).to.deep.equal(["January 2025"]);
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
        const { container } = await render(template, { interactive: true });
        expect(container.querySelector("caption").textContent).to.equal(month);
        expect(
            container.querySelector('[aria-current="date"]').textContent,
        ).to.equal(day);
    } finally {
        if (realTimeZone === undefined) delete process.env.TZ;
        else process.env.TZ = realTimeZone;
        vi.useRealTimers();
    }
});

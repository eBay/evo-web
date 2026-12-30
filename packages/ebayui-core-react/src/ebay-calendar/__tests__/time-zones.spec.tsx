import React, { act } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot, type Root } from "react-dom/client";
import { EbayCalendar } from "../index";

const realTimeZone = process.env.TZ;
let root: Root | undefined;

function setTimeZone(timeZone = realTimeZone) {
    if (timeZone === undefined) delete process.env.TZ;
    else process.env.TZ = timeZone;
}

afterEach(() => {
    act(() => root?.unmount());
    document.body.innerHTML = "";
    setTimeZone();
    vi.useRealTimers();
});

// Instants when the server's date, the user's and UTC's don't all agree
it.each([
    ["Pacific/Kiritimati", "America/Los_Angeles", "2027-01-01T02:00:00Z", "December 2026", "31"],
    ["America/Los_Angeles", "Pacific/Kiritimati", "2026-12-31T12:00:00Z", "January 2027", "1"],
])("rendered in %s, marks the user's today in %s at %s", async (serverZone, userZone, now, month, day) => {
    vi.useFakeTimers({ now: Date.parse(now), toFake: ["Date"] });
    setTimeZone(serverZone);
    const container = document.createElement("div");
    container.innerHTML = renderToString(<EbayCalendar interactive />);
    document.body.append(container);
    setTimeZone(userZone);

    const errors: unknown[] = [];
    const consoleError = vi.spyOn(console, "error").mockImplementation((error) => errors.push(error));
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    await act(async () => {
        root = hydrateRoot(container, <EbayCalendar interactive />, {
            onRecoverableError: (error) => errors.push(error),
        });
    });
    consoleError.mockRestore();

    expect(errors).toEqual([]);
    expect(container.querySelector("caption")).toHaveTextContent(month);
    const today = container.querySelector('[aria-current="date"]');
    expect(today).toHaveTextContent(day);
    expect(today).not.toHaveAttribute("tabindex");
});

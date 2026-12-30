import { vi } from "vitest";
import { act, type ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot, type Root } from "react-dom/client";

// Instants when the server's date, the user's and UTC's don't all agree
export const CASES = [
  [
    "Pacific/Kiritimati",
    "America/Los_Angeles",
    "2027-01-01T02:00:00Z",
    "December 2026",
    "31",
  ],
  [
    "America/Los_Angeles",
    "Pacific/Kiritimati",
    "2026-12-31T12:00:00Z",
    "January 2027",
    "1",
  ],
];

const realTimeZone = process.env.TZ;
let root: Root | undefined;

function setTimeZone(timeZone = realTimeZone) {
  if (timeZone === undefined) delete process.env.TZ;
  else process.env.TZ = timeZone;
}

export function cleanup() {
  act(() => root?.unmount());
  document.body.innerHTML = "";
  setTimeZone();
  vi.useRealTimers();
}

/** Renders `app` on a server in `serverZone`, then hydrates it in `userZone` */
export async function hydrateInTimeZone(
  app: ReactElement,
  serverZone: string,
  userZone: string,
  now: string,
) {
  vi.useFakeTimers({ now: Date.parse(now), toFake: ["Date"] });
  setTimeZone(serverZone);
  const container = document.createElement("div");
  container.innerHTML = renderToString(app);
  document.body.append(container);
  setTimeZone(userZone);

  const errors: unknown[] = [];
  const consoleError = vi
    .spyOn(console, "error")
    .mockImplementation((error) => errors.push(error));
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  await act(async () => {
    root = hydrateRoot(container, app, {
      onRecoverableError: (error) => errors.push(error),
    });
  });
  consoleError.mockRestore();
  return { container, errors };
}

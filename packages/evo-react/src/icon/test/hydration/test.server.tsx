// @vitest-environment jsdom
import { vi, it, expect } from "vitest";
import { act, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { EvoIconCart16 } from "../../icons/cart-16";
import { EvoIconAttention24 } from "../../icons/attention-24";
import { EvoIconProvider, ROOT_ID } from "../../context";

function renderOnServer(app: ReactNode) {
  vi.stubGlobal("window", undefined);
  try {
    return renderToString(app);
  } finally {
    vi.unstubAllGlobals();
  }
}

it("hydrates repeated icons without a mismatch and keeps one symbol per icon", async () => {
  const app = (
    <EvoIconProvider>
      <EvoIconCart16 />
      <EvoIconAttention24 />
      <EvoIconCart16 />
      <EvoIconAttention24 />
    </EvoIconProvider>
  );
  const html = renderOnServer(app);
  const container = document.createElement("div");
  container.innerHTML = html;
  document.body.appendChild(container);
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  const recoverableErrors: unknown[] = [];

  await act(async () => {
    hydrateRoot(container, app, {
      onRecoverableError: (error) => recoverableErrors.push(error),
    });
  });

  expect(html.match(/<symbol/g)?.length).toBe(2);
  expect(recoverableErrors).toEqual([]);
  expect(consoleError.mock.calls).toEqual([]);
  expect(container.querySelectorAll("defs").length).toBe(0);
  expect(
    container.querySelectorAll(`#${ROOT_ID} > symbol#icon-cart-16`).length,
  ).toBe(1);
  expect(
    container.querySelectorAll(`#${ROOT_ID} > symbol#icon-attention-24`).length,
  ).toBe(1);

  consoleError.mockRestore();
  vi.unstubAllGlobals();
});

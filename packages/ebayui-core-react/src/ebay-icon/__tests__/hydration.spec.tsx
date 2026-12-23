import React from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { act } from "@testing-library/react";
import { EbayIconProvider } from "../context";
import { EbayIconCart16 } from "../icons/ebay-icon-cart-16";
import { EbayIconAttention24 } from "../icons/ebay-icon-attention-24";

function renderOnServer(app: React.ReactNode) {
    vi.stubGlobal("window", undefined);
    try {
        return renderToString(app);
    } finally {
        vi.unstubAllGlobals();
    }
}

describe("ebay-icon hydration with provider", () => {
    it("hydrates repeated icons without a mismatch and keeps one symbol per icon", async () => {
        const app = (
            <EbayIconProvider>
                <EbayIconCart16 />
                <EbayIconAttention24 />
                <EbayIconCart16 />
                <EbayIconAttention24 />
            </EbayIconProvider>
        );
        const html = renderOnServer(app);
        const container = document.createElement("div");
        container.innerHTML = html;
        document.body.appendChild(container);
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
        expect(container.querySelectorAll("#ebayui-svg-symbols > symbol#icon-cart-16").length).toBe(1);
        expect(container.querySelectorAll("#ebayui-svg-symbols > symbol#icon-attention-24").length).toBe(1);

        consoleError.mockRestore();
    });
});

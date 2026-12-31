import { describe, it } from "vitest";
import { composeStories } from "@storybook/marko";
import { snapshotHTML } from "../../../common/test-utils/snapshots";
import * as stories from "../filter-menu.stories";
import { testPassThroughAttributes } from "../../../common/test-utils/server";
import { createRenderBody } from "../../../common/test-utils/shared";

const { Standard } = composeStories(stories);

const htmlSnap = snapshotHTML(__dirname);

describe("filter-menu", () => {
    it("renders basic version", async () => {
        await htmlSnap(Standard);
    });

    it("renders with aria-label", async () => {
        await htmlSnap(Standard, { ariaLabel: "test" });
    });

    it("renders with aria-labelledby", async () => {
        await htmlSnap(Standard, { ariaLabelledby: "test" });
    });

    it(`renders checked item`, async () => {
        await htmlSnap(Standard, {
            item: Standard.args.item.map((item, i) =>
                i === 1 ? { ...item, checked: true } : item,
            ),
        });
    });

    it(`renders disabled item`, async () => {
        await htmlSnap(Standard, {
            item: Standard.args.item.map((item, i) =>
                i === 1 ? { ...item, disabled: true } : item,
            ),
        });
    });

    it(`renders with footer text`, async () => {
        await htmlSnap(Standard, { footerText: "test text" });
    });

    it("renders with footer text and accessible text", async () => {
        await htmlSnap(Standard, {
            footerText: "test text",
            a11yFooterText: "test a11y",
        });
    });

    it(`renders with footer render body`, async () => {
        await htmlSnap(Standard, {
            footer: {
                renderBody: createRenderBody("test text"),
                a11yFooterText: "a11y text",
            },
        });
    });

    describe.each(["checkbox", "radio"])("%s form variant", (type) => {
        it("renders with a disabled item and footer", async () => {
            await htmlSnap(Standard, {
                variant: "form",
                type,
                footerText: "Apply",
                item: Standard.args.item.map((item, i) =>
                    i === 2 ? { ...item, disabled: true } : item,
                ),
            });
        });
    });

    testPassThroughAttributes(Standard);
    testPassThroughAttributes(Standard, {
        child: {
            name: "item",
            multiple: true,
        },
    });
});

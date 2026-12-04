import { describe, it, expect } from "vitest";
import { render } from "@marko/testing-library";

import { snapshotHTML } from "../../../common/test-utils/snapshots";
import template from "../index.marko";
import paypal24Colored from "../icons/ebay-paypal-24-colored-icon/index.marko";
import add24 from "../icons/ebay-add-24-icon/index.marko";

const iconName = "mic";
const progrmaBadgeIcon = "program-badge-authenticity-guaranteed";
const htmlSnap = snapshotHTML(__dirname);

describe("icon", () => {
    it("renders icon inline type with title text", async () => {
        const input = {
            _name: iconName,
            _type: "icon",
            a11yText: "inline icon",
        };
        await htmlSnap(template, input);
    });

    it("renders icon inline type without title text", async () => {
        const input = {
            _name: iconName,
            _type: "icon",
            htmlAttributes: {
                "data-testid": "icon",
            },
        };
        await htmlSnap(template, input);
    });

    it("renders icon no-skin-classes", async () => {
        const input = {
            _name: iconName,
            noSkinClasses: true,
            _type: "icon",
            class: "custom-class",
            htmlAttributes: {
                "data-testid": "icon",
            },
        };
        await htmlSnap(template, input);
    });

    it("renders filled status icon with no color modifier class", async () => {
        const input = {
            _name: "attention-filled-16",
            _size: "16",
            _type: "icon",
        };
        const { container } = await render(template, input);
        const icon = container.querySelector("svg");
        expect(icon.classList.contains("icon--16")).toBe(true);
        expect(icon.classList.contains("icon--attention-filled")).toBe(false);
    });

    it("sizes colored icons from their symbol viewBox", async () => {
        const { container } = await render(paypal24Colored);
        const icon = container.querySelector("svg");
        expect(icon.getAttribute("width")).toBe("38");
        expect(icon.getAttribute("height")).toBe("24");
    });

    it("does not size non-colored icons", async () => {
        const { container } = await render(add24);
        expect(container.querySelector("svg").hasAttribute("width")).toBe(
            false,
        );
    });

    it("lets html attributes override the colored icon size", async () => {
        const { container } = await render(paypal24Colored, {
            width: "76",
            height: "48",
        });
        const icon = container.querySelector("svg");
        expect(icon.getAttribute("width")).toBe("76");
        expect(icon.getAttribute("height")).toBe("48");
    });
});

describe("program badges", () => {
    it("renders program badge inline type with title text", async () => {
        const input = {
            _name: progrmaBadgeIcon,
            _type: "program-badge",
            a11yText: "inline icon",
        };

        await htmlSnap(template, input);
    });

    it("renders program badge inline type without title text", async () => {
        const input = {
            _name: iconName,
            _type: "program-badge",
            htmlAttributes: {
                "data-testid": "icon",
            },
        };
        await htmlSnap(template, input);
    });

    it("renders program badge no-skin-classes", async () => {
        const input = {
            _name: iconName,
            noSkinClasses: true,
            _type: "program-badge",
            class: "custom-class",
            htmlAttributes: {
                "data-testid": "icon",
            },
        };
        await htmlSnap(template, input);
    });
});

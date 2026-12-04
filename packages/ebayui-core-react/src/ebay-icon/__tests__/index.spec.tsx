import React from "react";
import { render } from "@testing-library/react";
import { composeStories } from "@storybook/react-vite";
import * as stories from "./index.stories";
import { EbayIconAdd12 } from "../icons/ebay-icon-add-12";
import { EbayIconAttentionFilled16 } from "../icons/ebay-icon-attention-filled-16";
import { EbayIconPaypal24Colored } from "../icons/ebay-icon-paypal-24-colored";

const { CustomColor, NonDecorative } = composeStories(stories);

vi.mock("../../common/random-id");

describe("ebay-icon rendering", () => {
    describe("AllIcons story", () => {
        it("renders icons correctly", () => {
            const { container } = render(<EbayIconAdd12 />);
            const [icon] = container.querySelectorAll("svg");
            expect(icon).toHaveAttribute("aria-hidden", "true");
            expect(icon).toHaveClass("icon icon--12");
            expect(icon).toHaveAttribute("focusable", "false");
            const useElement = icon.querySelector("use");
            expect(useElement).toHaveAttribute("xlink:href", "#icon-add-12");
        });
    });

    describe("CustomColor story", () => {
        it("renders icon correctly", () => {
            const { container } = render(<CustomColor />);
            const [, iconClass, iconStyle] = container.querySelectorAll("svg");
            expect(iconClass).toHaveClass("icon demo3");
            expect(iconStyle).toHaveAttribute("style", "color: green;");
        });
    });

    describe("filled status icon", () => {
        it("renders with no color modifier class", () => {
            const { container } = render(<EbayIconAttentionFilled16 />);
            const [icon] = container.querySelectorAll("svg");
            expect(icon).toHaveClass("icon icon--16");
            expect(icon.classList.contains("icon--attention-filled")).toBe(false);
        });
    });

    describe("Non_Decorative story", () => {
        it("renders icon correctly", () => {
            const { container } = render(<NonDecorative />);
            const [iconConfirmation, iconAttention] = container.querySelectorAll("svg");

            expect(iconConfirmation).toHaveClass("icon");
            expect(iconConfirmation).toHaveAttribute("aria-labelledby", "icon-title-abc123");
            const title = iconConfirmation.querySelector("title");
            expect(title).toHaveAttribute("id", "icon-title-abc123");

            expect(iconAttention).toHaveClass("icon");
            expect(iconAttention).toHaveAttribute("aria-label", "Attention");
        });
    });

    describe("colored icon", () => {
        it("is sized from its symbol viewBox", () => {
            const { container } = render(<EbayIconPaypal24Colored />);
            const [icon] = container.querySelectorAll("svg");
            expect(icon).toHaveAttribute("width", "38");
            expect(icon).toHaveAttribute("height", "24");
        });

        it("does not size non-colored icons", () => {
            const { container } = render(<EbayIconAdd12 />);
            const [icon] = container.querySelectorAll("svg");
            expect(icon).not.toHaveAttribute("width");
        });

        it("lets passed width and height override the size", () => {
            const { container } = render(<EbayIconPaypal24Colored width="76" height="48" />);
            const [icon] = container.querySelectorAll("svg");
            expect(icon).toHaveAttribute("width", "76");
            expect(icon).toHaveAttribute("height", "48");
        });
    });
});

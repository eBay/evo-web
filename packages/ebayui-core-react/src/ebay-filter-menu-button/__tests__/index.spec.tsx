/// <reference types="@testing-library/jest-dom" />
import { vi } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EbayFilterMenuButton, EbayFilterMenuItem } from "../index";

function setupMockEnv() {
    // Mock these properties only in test environment
    // but tests with display:none and hidden attribute will fail
    // those tests need to shift to browser tests
    if (
        typeof window !== "undefined" &&
        (window.navigator.userAgent.includes("Node.js") || window.navigator.userAgent.includes("jsdom"))
    ) {
        // Save original methods to restore later if needed
        Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetWidth");
        Object.getOwnPropertyDescriptor(HTMLElement.prototype, "offsetHeight");

        // Mock offsetWidth/Height
        Object.defineProperties(HTMLElement.prototype, {
            offsetWidth: {
                get() {
                    return 1;
                },
            },
            offsetHeight: {
                get() {
                    return 1;
                },
            },
        });

        // Mock getClientRects
        // @ts-expect-error here we are mocking the method, ignoring type methods
        HTMLElement.prototype.getClientRects = function () {
            return [{ width: 1, height: 1 }];
        };
    }
}

describe("EbayFilterMenuButton", () => {
    it("should not apply floating styles while collapsed", () => {
        const { container } = render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );

        expect(container.querySelector(".filter-menu-button__menu")).not.toHaveAttribute("style");
    });

    it("should call onExpand when the menu is expanded", async () => {
        const onExpand = vi.fn();
        render(
            <EbayFilterMenuButton onExpand={onExpand} text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
                <EbayFilterMenuItem>Option 2</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu");

        await userEvent.click(button);

        expect(onExpand).toHaveBeenCalled();
    });

    it("should call onCollapse when the menu is collapsed", async () => {
        const onCollapse = vi.fn();
        render(
            <EbayFilterMenuButton onCollapse={onCollapse} text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
                <EbayFilterMenuItem>Option 2</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu");

        await userEvent.click(button); // Expand
        await userEvent.click(button); // Collapse

        expect(onCollapse).toHaveBeenCalled();
    });

    it("should call onCollapse when Escape key is pressed", async () => {
        setupMockEnv();
        const onCollapse = vi.fn();
        render(
            <EbayFilterMenuButton onCollapse={onCollapse} text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
                <EbayFilterMenuItem>Option 2</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu");

        await userEvent.click(button); // Expand
        await userEvent.keyboard("{Escape}");

        expect(onCollapse).toHaveBeenCalled();
    });

    it("should add selected class when at least one option is checked", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem checked>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu").closest("button");
        expect(button).toHaveClass("filter-menu-button__button--selected");
        expect(button).not.toHaveClass("filter-chip--selected");
        expect(button).not.toHaveAttribute("aria-pressed");
    });

    it("should add selected class after selection", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
                <EbayFilterMenuItem>Option 2</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );

        const button = screen.getByText("Menu").closest("button") as HTMLButtonElement;

        await userEvent.click(button);
        await userEvent.click(screen.getByText("Option 1"));
        expect(button).toHaveClass("filter-menu-button__button--selected");
        expect(button).not.toHaveClass("filter-chip--selected");
        expect(button).not.toHaveAttribute("aria-pressed");
    });

    it("should remove selected class when no options are checked", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu").closest("button") as HTMLButtonElement;
        expect(button).not.toHaveClass("filter-menu-button__button--selected");
        expect(button).not.toHaveAttribute("aria-pressed");

        await userEvent.click(button);
        await userEvent.click(screen.getByText("Option 1"));
        expect(button).toHaveClass("filter-menu-button__button--selected");

        await userEvent.click(screen.getByText("Option 1"));

        expect(button).not.toHaveClass("filter-menu-button__button--selected");
    });

    it("should show clipped a11y text when items are selected", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem checked>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        expect(screen.getByText("Filter Applied")).toBeInTheDocument();
    });

    it("should hide clipped a11y text when no items are selected", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        expect(screen.queryByText("Filter Applied")).not.toBeInTheDocument();
    });

    it("should use custom a11yFilterAppliedText when provided", async () => {
        render(
            <EbayFilterMenuButton text="Menu" a11yFilterAppliedText="Filtre appliqué">
                <EbayFilterMenuItem checked>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        expect(screen.getByText("Filtre appliqué")).toBeInTheDocument();
    });

    it("should not render a count badge by default", async () => {
        render(
            <EbayFilterMenuButton text="Menu">
                <EbayFilterMenuItem checked>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        expect(screen.queryByText(/\(.*\)/)).not.toBeInTheDocument();
    });

    it("should render countText when provided", async () => {
        render(
            <EbayFilterMenuButton text="Menu" countText="(+3)">
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        expect(screen.getByText("(+3)")).toBeInTheDocument();
    });

    it("should use selected prop to override derived selected state", async () => {
        render(
            <EbayFilterMenuButton text="Menu" selected>
                <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu").closest("button");
        expect(button).toHaveClass("filter-menu-button__button--selected");
        expect(screen.getByText("Filter Applied")).toBeInTheDocument();
    });

    it("should use selected={false} to override derived selected state", async () => {
        render(
            <EbayFilterMenuButton text="Menu" selected={false}>
                <EbayFilterMenuItem checked>Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const button = screen.getByText("Menu").closest("button");
        expect(button).not.toHaveClass("filter-menu-button__button--selected");
        expect(screen.queryByText("Filter Applied")).not.toBeInTheDocument();
    });
});

describe.each(["radio", "checkbox"] as const)("%s form disclosure", (type) => {
    it("retains expanded state without declaring a menu popup", async () => {
        render(
            <EbayFilterMenuButton text="Menu" variant="form" type={type}>
                <EbayFilterMenuItem value="a">Option 1</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const trigger = screen.getByText("Menu").closest("button");
        expect(trigger).not.toHaveAttribute("aria-haspopup");
        expect(trigger).toHaveAttribute("aria-expanded", "false");
        await userEvent.click(trigger!);
        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(screen.queryByRole("menu")).not.toBeInTheDocument();
        await userEvent.click(trigger!);
        expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
});

it("declares a menu popup in menu mode", () => {
    render(
        <EbayFilterMenuButton text="Menu">
            <EbayFilterMenuItem>Option 1</EbayFilterMenuItem>
        </EbayFilterMenuButton>,
    );
    expect(screen.getByText("Menu").closest("button")).toHaveAttribute("aria-haspopup", "true");
});

describe("native form submission", () => {
    it.each(["radio", "checkbox"] as const)("submits selected %s values under the item name", async (type) => {
        render(
            <EbayFilterMenuButton text="Menu" variant="form" type={type} formName="filters">
                <EbayFilterMenuItem name="filter" value="one" checked>
                    One
                </EbayFilterMenuItem>
                <EbayFilterMenuItem name="filter" value="two">
                    Two
                </EbayFilterMenuItem>
                <EbayFilterMenuItem name="filter" value="disabled" checked={type === "checkbox"} disabled>
                    Disabled
                </EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const control = screen.getByLabelText("Two") as HTMLInputElement;
        const form = control.form!;
        expect(form.name).toBe("filters");
        expect(new FormData(form).getAll("filter")).toEqual(["one"]);
        await userEvent.click(control);
        expect(new FormData(form).getAll("filter")).toEqual(type === "radio" ? ["two"] : ["one", "two"]);
        for (const input of form.querySelectorAll("input")) {
            expect(input.name).toBe("filter");
        }
    });

    it("generates a shared name when omitted", () => {
        render(
            <EbayFilterMenuButton text="Menu" variant="form" type="radio">
                <EbayFilterMenuItem value="one">One</EbayFilterMenuItem>
                <EbayFilterMenuItem value="two">Two</EbayFilterMenuItem>
            </EbayFilterMenuButton>,
        );
        const first = screen.getByLabelText("One") as HTMLInputElement;
        const second = screen.getByLabelText("Two") as HTMLInputElement;
        expect(first.name).toBeTruthy();
        expect(second.name).toBe(first.name);
    });
});

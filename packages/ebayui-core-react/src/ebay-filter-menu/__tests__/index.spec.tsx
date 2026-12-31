/// <reference types="@testing-library/jest-dom" />
import { vi } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EbayFilterMenu from "../filter-menu";
import EbayFilterMenuItem from "../filter-menu-item";
import EbayFilterMenuFooterButton from "../filter-menu-footer-button";
import { eventOfType } from "../../common/event-utils/__tests__/helpers";

describe("EbayFilterMenu Component", () => {
    it("should render the filter menu with items", () => {
        render(
            <EbayFilterMenu>
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("menuitemcheckbox");
        expect(menuItems).toHaveLength(2);
    });

    it("should update search term on input change", async () => {
        render(<EbayFilterMenu searchHeaderPlaceholderText="Search..." />);
        const searchInput = screen.getByPlaceholderText("Search...");
        await userEvent.type(searchInput, "test");
        expect(searchInput).toHaveValue("test");
    });

    it("should call onSearchChange correctly", async () => {
        const handleSearchChange = vi.fn();
        render(<EbayFilterMenu searchHeaderPlaceholderText="Search..." onSearchChange={handleSearchChange} />);
        const searchInput = screen.getByPlaceholderText("Search...");
        await userEvent.type(searchInput, "test");
        expect(handleSearchChange).toHaveBeenCalledWith(eventOfType("change"), {
            searchTerm: "t",
        });
        expect(handleSearchChange).toHaveBeenCalledWith(eventOfType("change"), {
            searchTerm: "te",
        });
        expect(handleSearchChange).toHaveBeenCalledWith(eventOfType("change"), {
            searchTerm: "tes",
        });
        expect(handleSearchChange).toHaveBeenCalledWith(eventOfType("change"), {
            searchTerm: "test",
        });
    });

    it("should call onChange handler with correct parameters for radio type", async () => {
        const handleChange = vi.fn();
        render(
            <EbayFilterMenu onChange={handleChange} type="radio">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("menuitemradio");
        await userEvent.click(menuItems[0]);
        expect(handleChange).toHaveBeenCalledWith(eventOfType("click"), {
            index: 0,
            checked: ["item1"],
            checkedIndex: [0],
            currentChecked: true,
        });

        await userEvent.click(menuItems[1]);
        expect(handleChange).toHaveBeenCalledWith(eventOfType("click"), {
            index: 1,
            checked: ["item2"],
            checkedIndex: [1],
            currentChecked: true,
        });
    });

    it("should call onChange handler with correct parameters for checkbox type with multiple selections", async () => {
        const handleChange = vi.fn();
        render(
            <EbayFilterMenu onChange={handleChange} type="checkbox">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("menuitemcheckbox");
        await userEvent.click(menuItems[0]);
        await userEvent.click(menuItems[1]);
        expect(handleChange).toHaveBeenCalledWith(eventOfType("click"), {
            index: 1,
            checked: ["item1", "item2"],
            checkedIndex: [0, 1],
            currentChecked: true,
        });
    });

    it("should keep the selected checkbox item checked by value when items are filtered", async () => {
        const getCheckboxItem = (name: string) => screen.getByRole("menuitemcheckbox", { name });
        const { rerender } = render(
            <EbayFilterMenu type="checkbox">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item3">Item 3</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );

        await userEvent.click(getCheckboxItem("Item 2"));

        rerender(
            <EbayFilterMenu type="checkbox">
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item3">Item 3</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );

        expect(getCheckboxItem("Item 2")).toHaveAttribute("aria-checked", "true");
        expect(getCheckboxItem("Item 3")).toHaveAttribute("aria-checked", "false");
    });

    it("should preserve a selected checkbox item while it is filtered out", async () => {
        const getCheckboxItem = (name: string) => screen.getByRole("menuitemcheckbox", { name });
        const { rerender } = render(
            <EbayFilterMenu type="checkbox">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item3">Item 3</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );

        await userEvent.click(getCheckboxItem("Item 2"));

        rerender(
            <EbayFilterMenu type="checkbox">
                <EbayFilterMenuItem value="item3">Item 3</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );

        expect(getCheckboxItem("Item 3")).toHaveAttribute("aria-checked", "false");

        rerender(
            <EbayFilterMenu type="checkbox">
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item3">Item 3</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );

        expect(getCheckboxItem("Item 2")).toHaveAttribute("aria-checked", "true");
        expect(getCheckboxItem("Item 3")).toHaveAttribute("aria-checked", "false");
    });

    it("should update selected elements correctly when unselecting a checkbox", async () => {
        const handleChange = vi.fn();
        render(
            <EbayFilterMenu onChange={handleChange} type="checkbox">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("menuitemcheckbox");
        await userEvent.click(menuItems[0]);
        await userEvent.click(menuItems[1]);
        await userEvent.click(menuItems[0]); // Unselect the first item
        expect(handleChange).toHaveBeenCalledWith(eventOfType("click"), {
            index: 0,
            checked: ["item2"],
            checkedIndex: [1],
            currentChecked: false,
        });
    });

    it("should call onFormSubmit handler with correct parameters", async () => {
        const handleFormSubmit = vi.fn((event) => {
            event.preventDefault();
        });
        render(
            <EbayFilterMenu onFormSubmit={handleFormSubmit} variant="form">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuFooterButton>Submit</EbayFilterMenuFooterButton>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("checkbox");
        await userEvent.click(menuItems[0]); // Select the first item
        const footerButton = screen.getByText("Submit");
        await userEvent.click(footerButton);
        expect(handleFormSubmit).toHaveBeenCalledWith(eventOfType("submit"), {
            checked: ["item1"],
            checkedIndex: [0],
        });
    });

    it("should call onFormSubmit handler with correct parameters for radio buttons", async () => {
        const handleFormSubmit = vi.fn((event) => {
            event.preventDefault();
        });
        render(
            <EbayFilterMenu onFormSubmit={handleFormSubmit} variant="form" type="radio">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuItem value="item2">Item 2</EbayFilterMenuItem>
                <EbayFilterMenuFooterButton>Submit</EbayFilterMenuFooterButton>
            </EbayFilterMenu>,
        );
        const menuItems = screen.getAllByRole("radio");
        await userEvent.click(menuItems[0]); // Select the first item
        const footerButton = screen.getByText("Submit");
        await userEvent.click(footerButton);
        expect(handleFormSubmit).toHaveBeenCalledWith(eventOfType("submit"), {
            checked: ["item1"],
            checkedIndex: [0],
        });
    });

    it("should submit the form without toggling the item when Enter is pressed on a control", async () => {
        const handleFormSubmit = vi.fn((event) => {
            event.preventDefault();
        });
        const handleChange = vi.fn();
        render(
            <EbayFilterMenu onFormSubmit={handleFormSubmit} onChange={handleChange} variant="form">
                <EbayFilterMenuItem value="item1">Item 1</EbayFilterMenuItem>
                <EbayFilterMenuFooterButton>Submit</EbayFilterMenuFooterButton>
            </EbayFilterMenu>,
        );
        screen.getByRole("checkbox").focus();
        await userEvent.keyboard("{Enter}");
        expect(handleChange).not.toHaveBeenCalled();
        expect(handleFormSubmit).toHaveBeenCalledWith(eventOfType("submit"), {
            checked: [],
            checkedIndex: [],
        });
    });

    it("should handle footer button click", async () => {
        const handleFooterClick = vi.fn();
        render(
            <EbayFilterMenu onFooterClick={handleFooterClick}>
                <EbayFilterMenuFooterButton>Footer Button</EbayFilterMenuFooterButton>
            </EbayFilterMenu>,
        );
        const footerButton = screen.getByRole("button");
        await userEvent.click(footerButton);
        expect(handleFooterClick).toHaveBeenCalled();
    });
});

describe.each(["radio", "checkbox"] as const)("%s form semantics", (type) => {
    it("exposes labelled native controls and their states without menu roles", () => {
        render(
            <EbayFilterMenu variant="form" type={type}>
                <EbayFilterMenuItem value="selected" checked>
                    Selected
                </EbayFilterMenuItem>
                <EbayFilterMenuItem value="disabled" disabled>
                    Disabled
                </EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        expect(screen.getByRole(type, { name: "Selected" })).toBeChecked();
        expect(screen.getByRole(type, { name: "Disabled" })).toBeDisabled();
        expect(screen.queryByRole("menu")).not.toBeInTheDocument();
        expect(screen.queryByRole(`menuitem${type}`)).not.toBeInTheDocument();
        for (const control of screen.getAllByRole(type)) {
            const label = control.closest("label");
            expect(label).not.toHaveAttribute("role");
            expect(label).not.toHaveAttribute("aria-checked");
            expect(label).not.toHaveAttribute("aria-disabled");
        }
    });
});

describe("native form submission", () => {
    it.each(["radio", "checkbox"] as const)("submits selected %s values under the item name", async (type) => {
        render(
            <EbayFilterMenu variant="form" type={type} formName="filters">
                <EbayFilterMenuItem name="filter" value="one" checked>
                    One
                </EbayFilterMenuItem>
                <EbayFilterMenuItem name="filter" value="two">
                    Two
                </EbayFilterMenuItem>
                <EbayFilterMenuItem name="filter" value="disabled" checked={type === "checkbox"} disabled>
                    Disabled
                </EbayFilterMenuItem>
            </EbayFilterMenu>,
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
            <EbayFilterMenu variant="form" type="radio">
                <EbayFilterMenuItem value="one">One</EbayFilterMenuItem>
                <EbayFilterMenuItem value="two">Two</EbayFilterMenuItem>
            </EbayFilterMenu>,
        );
        const first = screen.getByLabelText("One") as HTMLInputElement;
        const second = screen.getByLabelText("Two") as HTMLInputElement;
        expect(first.name).toBeTruthy();
        expect(second.name).toBe(first.name);
    });
});

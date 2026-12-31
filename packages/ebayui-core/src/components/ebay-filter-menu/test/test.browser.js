import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { composeStories } from "@storybook/marko";
import { render, fireEvent, cleanup } from "@marko/testing-library";
import * as stories from "../filter-menu.stories";
import { pressKey } from "../../../common/test-utils/browser";
import { addRenderBodies } from "../../../common/storybook/utils";

const { Standard } = composeStories(stories);

const items = [...Standard.args.item];

afterEach(cleanup);

/** @type import("@marko/testing-library").RenderResult */
let component;

describe("given the menu is in the default state", () => {
    const firstItemText = items[0].renderBody;
    const secondItemText = items[1].renderBody;
    let footerButton, firstItem, secondItem;

    beforeEach(async () => {
        component = await render(Standard);
        footerButton = component.getAllByRole("button")[0];
        firstItem = component.getAllByRole("menuitemcheckbox")[0];
        secondItem = component.getAllByRole("menuitemcheckbox")[1];
    });

    describe("when an item is clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(component.getByText(firstItemText));
        });

        it("then it emits the change event with correct data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).to.length(1);

            const [[eventArg]] = selectEvents;
            expect(eventArg)
                .has.property("el")
                .toHaveTextContent(firstItemText);
            expect(eventArg).has.property("checked").to.deep.equal(["item 1"]);
        });
    });

    describe("when two items are clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(firstItem);
            await fireEvent.click(secondItem);
        });

        it("then it emits two menu-change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(2);

            const [firstEventData, secondEventData] = changeEvents.flat();
            expect(firstEventData).has.property("el", firstItem);
            expect(secondEventData).has.property("el", secondItem);
        });

        it("then both items are selected", () => {
            expect(firstItem).toHaveAttribute("aria-checked", "true");
            expect(secondItem).toHaveAttribute("aria-checked", "true");
        });
    });

    describe("when an item is checked and then unchecked", () => {
        beforeEach(async () => {
            await fireEvent.click(firstItem);
            await fireEvent.click(firstItem);
        });

        it("then it emits the change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(2);

            const [firstEventData, secondEventData] = changeEvents.flat();
            expect(firstEventData)
                .has.property("checked")
                .to.deep.equal(["item 1"]);
            expect(secondEventData).has.property("checked").to.deep.equal([]);
            expect(firstEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(secondEventData)
                .has.property("currentChecked")
                .to.equal(false);
            expect(firstEventData).has.property("index").to.equal(0);
            expect(secondEventData).has.property("index").to.equal(0);
        });

        it("then the item is unchecked", () => {
            expect(firstItem).toHaveAttribute("aria-checked", "false");
        });
    });

    describe("when an item is checked via the keyboard", () => {
        beforeEach(async () => {
            await pressKey(firstItem, {
                key: " ",
                keyCode: 32,
            });
        });

        it("then it emits the change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(1);

            const [firstEventData] = changeEvents.flat();
            expect(firstEventData)
                .has.property("el")
                .toHaveTextContent(firstItemText);
            expect(firstEventData)
                .has.property("checked")
                .to.deep.equal(["item 1"]);
            expect(firstEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(firstEventData).has.property("index").to.equal(0);
        });
    });

    describe("when the footer button is clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(footerButton);
        });

        it("then it emits the footer-click event", () => {
            const changeEvents = component.emitted("footer-click");
            expect(changeEvents).to.have.length(1);
        });
    });

    describe("when footer attributes are passed", () => {
        const footer = {
            renderBody: "Apply",
            disabled: true,
        };

        beforeEach(async () => {
            component = await render(Standard, { footer });
            footerButton = component.getAllByRole("button")[0];
        });
        it("then footer has attribute disabled", () => {
            expect(footerButton).toHaveAttribute("disabled");
        });
    });

    describe("when an item is added via input from its parent and the new item is clicked", () => {
        const newItems = addRenderBodies([
            ...items,
            {
                value: "item 4",
                renderBody: `item 4`,
            },
        ]);
        const fourthItem = "item 4";
        beforeEach(async () => {
            await component.rerender(
                Object.assign({}, Standard.args, { item: newItems }),
            );
            await fireEvent.click(component.getByText(fourthItem));
        });

        it("then it uses the new input in event data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).has.length(1);

            const [[eventArg]] = selectEvents;
            expect(eventArg).has.property("checked").to.deep.equal(["item 4"]);
            expect(eventArg).has.property("currentChecked").to.equal(true);
            expect(eventArg).has.property("index").to.equal(3);
        });
    });

    describe("when the down key is pressed from an item", () => {
        beforeEach(async () => {
            await pressKey(component.getByText(firstItemText), {
                key: "ArrowDown",
                keyCode: 40,
            });
        });

        it("then it emits the marko keydown event", () => {
            const keydownEvents = component.emitted("keydown");
            expect(keydownEvents).to.have.property("length", 1);
            expect(keydownEvents[0][0].index).to.equal(1);
        });
    });

    describe("when the up key is pressed from the first item", () => {
        beforeEach(async () => {
            await pressKey(component.getByText(firstItemText), {
                key: "ArrowUp",
                keyCode: 38,
            });
        });

        it("then it does not emit the marko keydown event", () => {
            const keydownEvents = component.emitted("keydown");
            expect(keydownEvents).to.have.property("length", 0);
        });
    });

    describe("when the up key is pressed from the second item", () => {
        beforeEach(async () => {
            await pressKey(component.getByText(secondItemText), {
                key: "ArrowUp",
                keyCode: 38,
            });
        });

        it("then it emits the marko keydown event", () => {
            const keydownEvents = component.emitted("keydown");
            expect(keydownEvents).to.have.property("length", 1);
            expect(keydownEvents[0][0].index).to.equal(0);
        });
    });
});

describe("given the menu is in the radio state", () => {
    const firstItemText = items[0].renderBody;
    let footerButton, firstItem, secondItem;

    beforeEach(async () => {
        component = await render(Standard, { type: "radio" });
        footerButton = component.getAllByRole("button")[0];
        firstItem = component.getAllByRole("menuitemradio")[0];
        secondItem = component.getAllByRole("menuitemradio")[1];
    });

    describe("when an item is clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(component.getByText(firstItemText));
        });

        it("then it emits the change event with correct data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).to.length(1);

            const [[eventArg]] = selectEvents;
            expect(eventArg)
                .has.property("el")
                .toHaveTextContent(firstItemText);
            expect(eventArg).has.property("checked").to.deep.equal(["item 1"]);
            expect(eventArg).has.property("currentChecked").to.equal(true);
            expect(eventArg).has.property("index").to.equal(0);
        });
    });

    describe("when two items are clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(firstItem);
            await fireEvent.click(secondItem);
        });

        it("then it emits two menu-change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(2);

            const [firstEventData, secondEventData] = changeEvents.flat();
            expect(firstEventData).has.property("el", firstItem);
            expect(secondEventData).has.property("el", secondItem);
            expect(firstEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(secondEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(firstEventData).has.property("index").to.equal(0);
            expect(secondEventData).has.property("index").to.equal(1);
        });

        it("then only last item is selected", () => {
            expect(firstItem).toHaveAttribute("aria-checked", "false");
            expect(secondItem).toHaveAttribute("aria-checked", "true");
        });
    });

    describe("when an item is clicked twice", () => {
        beforeEach(async () => {
            await fireEvent.click(firstItem);
            await fireEvent.click(firstItem);
        });

        it("then it emits the change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(2);

            const [firstEventData, secondEventData] = changeEvents.flat();
            expect(firstEventData)
                .has.property("checked")
                .to.deep.equal(["item 1"]);
            expect(secondEventData)
                .has.property("checked")
                .to.deep.equal(["item 1"]);
            expect(firstEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(secondEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(firstEventData).has.property("index").to.equal(0);
            expect(secondEventData).has.property("index").to.equal(0);
        });

        it("then the item is still checked", () => {
            expect(firstItem).toHaveAttribute("aria-checked", "true");
        });
    });

    describe("when an item is checked via the keyboard", () => {
        beforeEach(async () => {
            await pressKey(firstItem, {
                key: " ",
                keyCode: 32,
            });
        });

        it("then it emits the change events with correct data", () => {
            const changeEvents = component.emitted("change");
            expect(changeEvents).to.have.length(1);

            const [firstEventData] = changeEvents.flat();
            expect(firstEventData)
                .has.property("el")
                .toHaveTextContent(firstItemText);
            expect(firstEventData)
                .has.property("checked")
                .to.deep.equal(["item 1"]);
            expect(firstEventData)
                .has.property("currentChecked")
                .to.equal(true);
            expect(firstEventData).has.property("index").to.equal(0);
        });
    });

    describe("when the footer button is clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(footerButton);
        });

        it("then it emits the footer-click event", () => {
            const changeEvents = component.emitted("footer-click");
            expect(changeEvents).to.have.length(1);
        });
    });

    describe("when an item is added via input from its parent and the new item is clicked", () => {
        const newItems = addRenderBodies([
            ...items,
            {
                value: "item 4",
                renderBody: `item 4`,
            },
        ]);
        const fourthItem = "item 4";

        beforeEach(async () => {
            await component.rerender(
                Object.assign({}, Standard.args, {
                    item: newItems,
                    type: "radio",
                }),
            );
            await fireEvent.click(component.getByText(fourthItem));
        });

        it("then it uses the new input in event data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).has.length(1);

            const [[eventArg]] = selectEvents;
            expect(eventArg).has.property("checked").to.deep.equal(["item 4"]);
            expect(eventArg).has.property("currentChecked").to.equal(true);
            expect(eventArg).has.property("index").to.equal(3);
        });
    });
});

describe("given the menu item is disabled", () => {
    const firstItemText = items[0].renderBody;
    let firstItem;
    let secondItem;

    beforeEach(async () => {
        items[0] = Object.assign({}, items[0], { disabled: true });

        component = await render(Standard, { item: addRenderBodies(items) });

        firstItem = component.getAllByRole("menuitemcheckbox")[0];
        secondItem = component.getAllByRole("menuitemcheckbox")[1];
    });

    describe("when an item is clicked", () => {
        beforeEach(async () => {
            await fireEvent.click(component.getByText(firstItemText));
        });

        it("then it does not emit the change event with correct data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).to.length(0);
        });
    });

    describe("when the current item is pressed with space", () => {
        beforeEach(async () => {
            await pressKey(firstItem, {
                key: " ",
                keyCode: 32,
            });
        });

        it("then it does not emit the change event with the correct data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).has.length(0);
        });
    });
    describe("when the second item is pressed with space", () => {
        beforeEach(async () => {
            await pressKey(secondItem, {
                key: " ",
                keyCode: 32,
            });
        });

        it("then it emits the change event with the correct data", () => {
            const selectEvents = component.emitted("change");
            expect(selectEvents).has.length(1);

            const [[eventArg]] = selectEvents;
            expect(eventArg).has.property("checked").to.deep.equal(["item 2"]);
            expect(eventArg).has.property("currentChecked").to.equal(true);
            expect(eventArg).has.property("index").to.equal(1);
        });
    });
});

describe.each(["radio", "checkbox"])("%s form semantics", (type) => {
    it("exposes labelled native controls and their states without menu roles", async () => {
        component = await render(Standard, {
            variant: "form",
            type,
            item: addRenderBodies([
                { value: "selected", renderBody: "Selected", checked: true },
                { value: "disabled", renderBody: "Disabled", disabled: true },
            ]),
        });
        expect(component.getByRole(type, { name: "Selected" })).toBeChecked();
        expect(component.getByRole(type, { name: "Disabled" })).toBeDisabled();
        expect(component.queryByRole("menu")).toBeNull();
        expect(component.queryByRole(`menuitem${type}`)).toBeNull();
        for (const control of component.getAllByRole(type)) {
            const label = control.closest("label");
            expect(label).not.toHaveAttribute("role");
            expect(label).not.toHaveAttribute("aria-checked");
            expect(label).not.toHaveAttribute("aria-disabled");
        }
    });
});

describe.each(["radio", "checkbox"])("%s native form submission", (type) => {
    it("submits selected values under the shared name and excludes disabled items", async () => {
        component = await render(Standard, {
            variant: "form",
            type,
            formName: "filters",
            item: addRenderBodies([
                {
                    name: "filter",
                    value: "one",
                    renderBody: "One",
                    checked: true,
                },
                { name: "filter", value: "two", renderBody: "Two" },
                {
                    name: "filter",
                    value: "disabled",
                    renderBody: "Disabled",
                    checked: type === "checkbox",
                    disabled: true,
                },
            ]),
        });
        const control = component.getByRole(type, { name: "Two" });
        const form = control.form;
        expect(form.name).toBe("filters");
        expect(new FormData(form).getAll("filter")).toEqual(["one"]);
        await fireEvent.click(component.getByText("Two"));
        expect(new FormData(form).getAll("filter")).toEqual(
            type === "radio" ? ["two"] : ["one", "two"],
        );
        for (const input of form.querySelectorAll("input")) {
            expect(input.name).toBe("filter");
        }
    });

    it("generates a shared name when omitted", async () => {
        component = await render(Standard, { variant: "form", type });
        const controls = component.getAllByRole(type);
        expect(controls[0].name).toBeTruthy();
        expect(new Set(controls.map((control) => control.name)).size).toBe(1);
    });
});

describe.each(["radio", "checkbox"])("%s form state", (type) => {
    let form;

    beforeEach(async () => {
        component = await render(Standard, {
            variant: "form",
            type,
            footerText: "Apply",
            item: addRenderBodies([
                { value: "one", renderBody: "One" },
                { value: "two", renderBody: "Two" },
            ]),
        });
        form = component.container.querySelector("form");
        form.addEventListener("submit", (e) => e.preventDefault());
    });

    const checkedValues = () =>
        [...form.querySelectorAll("input:checked")].map((input) => input.value);

    it("emits one change event when the native input is clicked", async () => {
        await fireEvent.click(component.getByRole(type, { name: "Two" }));

        const changeEvents = component.emitted("change");
        expect(changeEvents).to.length(1);
        expect(changeEvents[0][0])
            .has.property("checked")
            .to.deep.equal(["two"]);
    });

    it("emits one change event when the label text is clicked", async () => {
        await fireEvent.click(component.getByText("Two"));

        expect(component.emitted("change")).to.length(1);
        expect(checkedValues()).to.deep.equal(["two"]);
    });

    it("reports the clicked controls in the form-submit event", async () => {
        await fireEvent.click(component.getByRole(type, { name: "One" }));
        await fireEvent.click(component.getByRole(type, { name: "Two" }));
        await fireEvent.click(component.getByText("Apply"));

        const [[submitEvent]] = component.emitted("form-submit");
        expect(submitEvent)
            .has.property("checked")
            .to.deep.equal(checkedValues());
        expect(checkedValues()).to.deep.equal(
            type === "radio" ? ["two"] : ["one", "two"],
        );
    });

    it("keeps earlier native clicks after a later re-render", async () => {
        await fireEvent.click(component.getByRole(type, { name: "Two" }));
        await fireEvent.click(component.getByText("One"));

        expect(checkedValues()).to.deep.equal(
            type === "radio" ? ["one"] : ["one", "two"],
        );
    });
});

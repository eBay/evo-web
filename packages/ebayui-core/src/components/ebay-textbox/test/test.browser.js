import { afterEach, beforeEach, describe, it, expect } from "vitest";
import { composeStories } from "@storybook/marko";
import { render, fireEvent, cleanup } from "@marko/testing-library";
import template from "../index.marko";
import componentB from "../component-browser";
import * as stories from "../textbox.stories";

const { Isolated, FloatingLabel, BothIcons } = composeStories(stories);

componentB.renderer = template._; // Allow re-rendering the split component for testing.
afterEach(cleanup);

/** @type import("@marko/testing-library").RenderResult */
let component;

describe("given an input textbox", () => {
    beforeEach(async () => {
        component = await render(Isolated, { value: "test-value" });
    });

    [
        "change",
        "input",
        "focus",
        "blur",
        "keyDown",
        "keyPress",
        "keyUp",
        "invalid",
    ].forEach((eventName) => {
        describe(`when native event is fired: ${eventName}`, () => {
            beforeEach(async () => {
                await fireEvent[eventName](component.getByRole("textbox"));
            });

            it("then it emits the event", () => {
                const events = component.emitted(
                    eventName === "input"
                        ? "input-change"
                        : eventName.toLowerCase(),
                );
                expect(events).has.length(1);

                const [[eventArg]] = events;
                expect(eventArg).has.property("value", "test-value");
                expect(eventArg)
                    .has.property("originalEvent")
                    .is.an.instanceOf(Event);
            });
        });
    });
});

describe("given an input textbox with floating label and no value", () => {
    beforeEach(async () => {
        component = await render(FloatingLabel, { value: "" });
    });

    it("then component is wrapped into floating label element", () => {
        expect(component.container.firstElementChild).toHaveClass(
            "floating-label",
        );
    });

    it("then a placeholder from htmlAttributes is kept", async () => {
        cleanup();
        component = await render(FloatingLabel, {
            value: "",
            htmlAttributes: { placeholder: "Hint" },
        });
        expect(component.getByRole("textbox")).toHaveAttribute(
            "placeholder",
            "Hint",
        );
    });

    it("then the input has a blank placeholder", () => {
        expect(component.getByRole("textbox")).toHaveAttribute(
            "placeholder",
            " ",
        );
    });

    describe("when the component is updated/re-rendered", () => {
        beforeEach(async () => {
            await component.rerender();
        });

        it("it should send a textbox floating label init event", () => {
            expect(component.emitted("floating-label-init")).has.length(1);
        });
    });
});

describe("when the component has a postfix button", () => {
    beforeEach(async () => {
        component = await render(BothIcons);
        await fireEvent.click(component.getByLabelText("Clear"));
    });

    it("it should trigger a postfix click event", () => {
        expect(component.emitted("button-click")).has.length(1);
    });
});

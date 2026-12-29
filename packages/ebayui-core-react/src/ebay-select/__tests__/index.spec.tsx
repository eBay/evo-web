import React from "react";
import { vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { EbaySelect, EbaySelectOption } from "../index";
import { eventOfType } from "../../common/event-utils/__tests__/helpers";

const EbaySelectWith3Options = (props) => (
    <EbaySelect {...props}>
        <EbaySelectOption value="">Please Select</EbaySelectOption>
        <EbaySelectOption value="1">Option 1</EbaySelectOption>
        <EbaySelectOption value="2">Option 2</EbaySelectOption>
        <EbaySelectOption value="3">Option 3</EbaySelectOption>
    </EbaySelect>
);
describe("<EbaySelect>", () => {
    describe("aria-invalid", () => {
        it("should be set by invalid", () => {
            const { getByRole } = render(<EbaySelectWith3Options invalid />);
            expect(getByRole("combobox")).toHaveAttribute("aria-invalid", "true");
        });
        it("should keep a given value when invalid is not set", () => {
            const { getByRole } = render(<EbaySelectWith3Options aria-invalid="grammar" />);
            expect(getByRole("combobox")).toHaveAttribute("aria-invalid", "grammar");
        });
    });
    describe("on render", () => {
        it("should pass a proper className to a wrapper element", () => {
            const wrapper = render(<EbaySelectWith3Options name="form-select" value="1" className="blueText" />);
            expect(wrapper.container.querySelectorAll("span")[0]).toHaveClass("blueText");
        });

        it("should pass a `disabled` prop to a `select` element", () => {
            const wrapper = render(<EbaySelectWith3Options name="form-select" value="1" disabled />);
            expect(wrapper.getByRole("combobox")).toHaveAttribute("disabled", "");
        });
    });
    describe("on select-dropdown change", () => {
        it("should fire onChange event", () => {
            const spy = vi.fn();
            const wrapper = render(<EbaySelectWith3Options name="foo" value="1" onChange={spy} />);
            const index = 3;
            const selectedValue = "3";
            simulateSelectChange(wrapper, selectedValue, index);

            expect(spy).toHaveBeenCalledTimes(1);
            expect(spy).toHaveBeenCalledWith(eventOfType("change"), { index, selected: [selectedValue] });
        });
    });

    describe("on uncontrolled component", () => {
        let wrapper;
        let spy;

        beforeEach(() => {
            spy = vi.fn();
            wrapper = render(<EbaySelectWith3Options name="foo" defaultValue="2" onChange={spy} />);
        });

        it("should set initial selected value", () => {
            expect(wrapper.getByRole("combobox")).toHaveValue("2");
        });

        it("should automatically render the newly selected value when select changes", () => {
            simulateSelectChange(wrapper, "3", 3);

            expect(wrapper.getByRole("combobox")).toHaveValue("3");
        });
    });

    describe("in case for controlled component", () => {
        let wrapper;
        let spy;

        beforeEach(() => {
            spy = vi.fn();
            wrapper = render(<EbaySelectWith3Options name="foo" value="2" onChange={spy} />);
        });

        it("should set initial selected value", () => {
            expect(wrapper.getByRole("combobox")).toHaveValue("2");
        });

        it("should not automatically update the newly selected value when select changes", () => {
            simulateSelectChange(wrapper, "3", 3);

            expect(wrapper.getByRole("combobox")).toHaveValue("2");
        });
    });

    describe("disabled options", () => {
        it("should render disabled attribute on option element", () => {
            const wrapper = render(
                <EbaySelect name="test-select">
                    <EbaySelectOption value="1">Option 1</EbaySelectOption>
                    <EbaySelectOption value="2" disabled>
                        Option 2 (Disabled)
                    </EbaySelectOption>
                    <EbaySelectOption value="3">Option 3</EbaySelectOption>
                </EbaySelect>,
            );

            const options = wrapper.container.querySelectorAll("option");
            expect(options[0]).not.toHaveAttribute("disabled");
            expect(options[1]).toHaveAttribute("disabled");
            expect(options[2]).not.toHaveAttribute("disabled");
        });
    });
});

function simulateSelectChange(wrapper, selectedValue, selectedIndex) {
    fireEvent.change(wrapper.getByRole("combobox"), {
        target: {
            value: selectedValue,
            selectedIndex: selectedIndex,
        },
    });
}

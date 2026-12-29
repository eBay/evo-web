import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { EvoField, EvoFloatingLabel, EvoLabel } from "../../field";
import { EvoIconClose12 } from "../../icon/icons/close-12";
import { EvoCombobox } from "../combobox";
import { EvoComboboxOption } from "../combobox-option";

function renderCombobox(props: Parameters<typeof EvoCombobox>[0] = {}) {
  return renderToString(
    <EvoCombobox aria-label="Campaign" {...props}>
      <EvoComboboxOption text="August Campaign" />
      <EvoComboboxOption text="Basic Offer" />
    </EvoCombobox>,
  );
}

describe("EvoCombobox SSR", () => {
  it("renders the default combobox", () => {
    expect(renderCombobox()).toMatchSnapshot();
  });

  it("renders a fluid combobox with a floating label", () => {
    expect(
      renderToString(
        <EvoField layout="block">
          <EvoFloatingLabel>
            <EvoLabel htmlFor="campaign">Campaign</EvoLabel>
            <EvoCombobox id="campaign" defaultValue="August Campaign" fluid>
              <EvoComboboxOption text="August Campaign" />
              <EvoComboboxOption text="Basic Offer" />
            </EvoCombobox>
          </EvoFloatingLabel>
        </EvoField>,
      ),
    ).toMatchSnapshot();
  });

  it("renders auto filtering for a nonmatching prefilled value", () => {
    expect(
      renderCombobox({ defaultValue: "missing", filterMethod: "auto" }),
    ).toMatchSnapshot();
  });

  it("renders supplied suggestions in manual mode", () => {
    expect(
      renderCombobox({ defaultValue: "missing", filterMethod: "manual" }),
    ).toMatchSnapshot();
  });

  it("renders input-independent suggestions in none mode", () => {
    expect(
      renderCombobox({ defaultValue: "missing", filterMethod: "none" }),
    ).toMatchSnapshot();
  });

  it("renders an open borderless combobox", () => {
    expect(
      renderCombobox({ borderless: true, defaultOpen: true }),
    ).toMatchSnapshot();
  });

  it("renders a detached listbox", () => {
    expect(
      renderCombobox({ defaultOpen: true, detachPopover: true }),
    ).toMatchSnapshot();
  });

  it("renders a disabled combobox as closed", () => {
    expect(
      renderCombobox({ defaultOpen: true, disabled: true }),
    ).toMatchSnapshot();
  });

  it("renders an actionable postfix", () => {
    expect(
      renderCombobox({
        postfix: {
          icon: <EvoIconClose12 />,
          buttonProps: { a11yText: "Clear" },
        },
      }),
    ).toMatchSnapshot();
  });
});

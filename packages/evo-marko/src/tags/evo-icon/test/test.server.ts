import { describe, it, expect } from "vitest";
import { render } from "@marko/testing-library";

import { snapshotHTML } from "../../../common/test-utils/snapshots";
import template from "../index.marko";
import paypal24Colored from "../tags/evo-icon-paypal-24-colored.marko";
import add24 from "../tags/evo-icon-add-24.marko";

const iconName = "mic";
const progrmaBadgeIcon = "program-badge-authenticity-guaranteed";

describe("icon", () => {
  it("renders icon inline type with title text", async () => {
    const input = {
      _name: iconName,
      _type: "icon",
      _symbol: () => {},
      a11yText: "inline icon",
    };
    await snapshotHTML(template, input);
  });

  it("renders icon inline type without title text", async () => {
    const input = {
      _name: iconName,
      _type: "icon",
      _symbol: () => {},
    };
    await snapshotHTML(template, input);
  });

  it("renders icon no-skin-classes", async () => {
    const input = {
      _name: iconName,
      _type: "icon",
      class: "custom-class",
      _symbol: () => {},
    };
    await snapshotHTML(template, input);
  });

  it("renders filled status icon with no color modifier class", async () => {
    const input = {
      _name: "attention-filled-16",
      _size: "16",
      _type: "icon",
      _symbol: () => {},
    };
    const { container } = await render(template, input);
    const icon = container.querySelector("svg");
    expect(icon?.classList.contains("icon--16")).toBe(true);
    expect(icon?.classList.contains("icon--attention-filled")).toBe(false);
  });

  it("sizes colored icons from their symbol viewBox", async () => {
    const { container } = await render(paypal24Colored);
    const icon = container.querySelector("svg");
    expect(icon?.getAttribute("width")).toBe("38");
    expect(icon?.getAttribute("height")).toBe("24");
  });

  it("does not size non-colored icons", async () => {
    const { container } = await render(add24);
    expect(container.querySelector("svg")?.hasAttribute("width")).toBe(false);
  });

  it("lets a passed width and height override the colored icon size", async () => {
    const { container } = await render(paypal24Colored, {
      width: "76",
      height: "48",
    });
    const icon = container.querySelector("svg");
    expect(icon?.getAttribute("width")).toBe("76");
    expect(icon?.getAttribute("height")).toBe("48");
  });
});

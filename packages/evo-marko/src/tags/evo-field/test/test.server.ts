import { it, expect } from "vitest";
import { render } from "@marko/testing-library";
import Default from "../examples/default.marko";
import WithDescription from "../examples/with-description.marko";

it("labels its control", async () => {
  const { getByLabelText } = await render(Default);
  expect(getByLabelText("Email address").tagName).toBe("INPUT");
});

it("describes its control", async () => {
  const { getByRole, getByText } = await render(WithDescription);
  expect(getByRole("textbox").getAttribute("aria-describedby")).toBe(
    getByText("Include the brand and model so buyers can find it.").id,
  );
});

it("uses a given controlId for its control", async () => {
  const { getByLabelText } = await render(Default, {
    controlId: "buyer-email",
  });
  expect(getByLabelText("Email address").id).toBe("buyer-email");
});

it("passes required and disabled to its control", async () => {
  const { getByRole } = await render(WithDescription, { disabled: true });
  const textbox = getByRole("textbox") as HTMLInputElement;
  expect(textbox.required).toBe(true);
  expect(textbox.disabled).toBe(true);
});

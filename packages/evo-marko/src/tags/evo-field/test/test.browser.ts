import { afterEach, expect, it } from "vitest";
import { cleanup, render } from "@marko/testing-library";
import WithError from "../examples/with-error.marko";

afterEach(cleanup);

it("names an error in its control's description", async () => {
  const { getByRole } = await render(WithError);
  expect(getByRole("textbox")).toHaveAccessibleDescription(
    "Error Enter a valid email address.",
  );
});

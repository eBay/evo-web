import { use } from "react";
import classNames from "classnames";
import { FloatingLabelContext } from "./context";
import type { EvoLabelProps } from "./types";

/**
 * Names a field control. Set `htmlFor` to the control's `id`; `required` adds
 * only the visual mark, so the control also needs native `required`.
 *
 * @summary Associated field label.
 */
export function EvoLabel({
  className,
  children,
  stacked = false,
  required = false,
  position = "start",
  ...rest
}: EvoLabelProps) {
  const floating = use(FloatingLabelContext);
  return (
    <label
      {...rest}
      className={classNames(
        floating
          ? [
              "floating-label__label",
              floating.static && "floating-label__label--static",
            ]
          : [
              "field__label",
              stacked && "field__label--stacked",
              position === "end" && "field__label--end",
            ],
        className,
      )}
    >
      {children}
      {required && (
        <>
          {" "}
          <sup aria-hidden="true">*</sup>
        </>
      )}
    </label>
  );
}

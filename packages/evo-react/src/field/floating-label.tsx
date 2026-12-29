import { use } from "react";
import type { ComponentProps } from "react";
import classNames from "classnames";
import { FieldLayoutContext, FloatingLabelContext } from "./context";
import type { EvoFloatingLabelProps } from "./types";
import "@ebay/skin/floating-label.mjs";

/**
 * Puts an `EvoLabel` inside its control, raised once the control has focus or
 * a value. Wrap the label and one control; Skin takes the label's state from
 * the control, so set `disabled` and `invalid` on the control.
 *
 * ## Usage
 *
 * ```tsx
 * import { EvoField, EvoFloatingLabel, EvoLabel } from "@evo-web/react/field";
 * import { EvoInput } from "@evo-web/react/input";
 *
 * <EvoField layout="block">
 *   <EvoFloatingLabel>
 *     <EvoLabel htmlFor="email">Email address</EvoLabel>
 *     <EvoInput id="email" type="email" />
 *   </EvoFloatingLabel>
 * </EvoField>
 * ```
 *
 * @summary Floating label around a field's label and control.
 */
export function EvoFloatingLabel({
  static: isStatic = false,
  className,
  children,
  ...rest
}: EvoFloatingLabelProps) {
  const classes = classNames("floating-label", className);
  const content = (
    <FloatingLabelContext value={{ static: isStatic }}>
      {children}
    </FloatingLabelContext>
  );
  if (use(FieldLayoutContext) === "block") {
    return (
      <div {...(rest as ComponentProps<"div">)} className={classes}>
        {content}
      </div>
    );
  }
  return (
    <span {...(rest as ComponentProps<"span">)} className={classes}>
      {content}
    </span>
  );
}

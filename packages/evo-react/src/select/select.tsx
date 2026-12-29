import type { ChangeEvent } from "react";
import classNames from "classnames";
import { EvoIconChevronDown12 } from "../icon/icons/chevron-down-12";
import type { EvoSelectProps } from "./types";
import "@ebay/skin/select.mjs";

/**
 * Selects let users choose from a list of options using the browser's native
 * select control.
 *
 * `EvoSelectOption` renders an option. Place grouped options inside
 * `EvoSelectOptionGroup`; this keeps the native `<optgroup>` structure without
 * inspecting children. `value` and `onChange` support controlled use,
 * while `defaultValue` supports uncontrolled use. For a floating label, wrap it
 * with its `EvoLabel` in `EvoFloatingLabel`.
 *
 * ## Usage
 *
 * ```tsx
 * import {
 *   EvoSelect,
 *   EvoSelectOption,
 * } from "@evo-web/react/select";
 *
 * <EvoSelect aria-label="Shipping method" defaultValue="standard">
 *   <EvoSelectOption value="standard">Standard</EvoSelectOption>
 *   <EvoSelectOption value="express">Express</EvoSelectOption>
 * </EvoSelect>
 * ```
 *
 * @summary Native select with Skin styling.
 */
export function EvoSelect<Value extends string = string>({
  borderless = false,
  className,
  defaultValue,
  fluid = false,
  multiple,
  onChange,
  size = "regular",
  style,
  value,
  ...rest
}: EvoSelectProps<Value>) {
  const isControlled = value !== undefined;

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (multiple) {
      onChange?.(
        Array.from(
          event.currentTarget.selectedOptions,
          (option) => option.value,
        ) as Value[],
      );
    } else {
      onChange?.(event.currentTarget.value as Value);
    }
  };

  return (
    <span
      className={classNames(
        "select",
        size === "large" && "select--large",
        fluid && "select--fluid",
        borderless && "select--borderless",
        className,
      )}
      style={style}
    >
      <select
        {...rest}
        defaultValue={isControlled ? undefined : defaultValue}
        multiple={multiple}
        onChange={handleChange}
        value={value}
      />
      <EvoIconChevronDown12 height="8" width="8" />
    </span>
  );
}

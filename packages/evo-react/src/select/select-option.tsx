import type { EvoSelectOptionProps } from "./types";

/**
 * An option in `EvoSelect` or `EvoSelectOptionGroup`.
 *
 * @summary Native select option.
 */
export function EvoSelectOption(props: EvoSelectOptionProps) {
  return <option {...props} />;
}

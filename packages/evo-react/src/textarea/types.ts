import type { ComponentProps } from "react";

export type InputSize = "regular" | "large";

export type EvoTextareaProps = ComponentProps<"textarea"> & {
  /** Makes the textarea fill its containing block. */
  fluid?: boolean;
  /** Selects the regular or large Skin textarea treatment. Defaults to `"regular"`. */
  inputSize?: InputSize;
  /** Applies invalid styling and sets `aria-invalid="true"` on the textarea. */
  invalid?: boolean;
};

import classNames from "classnames";
import { useFloatingLabelPlaceholder } from "../field/context";
import type { EvoTextareaProps } from "./types";
import "@ebay/skin/textbox.mjs";

/**
 * Text areas allow users to enter text across multiple lines.
 *
 * `EvoTextarea` supports the `invalid` and `fluid` props, and native
 * `<textarea>` props. For a floating label, wrap it with its `EvoLabel` in
 * `EvoFloatingLabel`.
 *
 * ## Usage
 *
 * ```tsx
 * import { EvoTextarea } from "@evo-web/react/textarea";
 *
 * <EvoTextarea aria-label="Description" rows={4} />
 * ```
 *
 * @summary Multi-line text input.
 */
export function EvoTextarea({
  "aria-invalid": ariaInvalid,
  className,
  disabled,
  fluid,
  inputSize = "regular",
  invalid,
  placeholder,
  readOnly,
  style,
  ...rest
}: EvoTextareaProps) {
  const controlPlaceholder = useFloatingLabelPlaceholder(placeholder);
  const Wrapper = fluid ? "div" : "span";

  return (
    <Wrapper
      className={classNames(
        "textbox",
        disabled && "textbox--disabled",
        invalid && "textbox--invalid",
        readOnly && "textbox--readonly",
        inputSize === "large" && "textbox--large",
        fluid && "textbox--fluid",
        className,
      )}
      style={style}
    >
      <textarea
        {...rest}
        className="textbox__control"
        aria-invalid={invalid ? "true" : ariaInvalid}
        disabled={disabled}
        placeholder={controlPlaceholder}
        readOnly={readOnly}
      />
    </Wrapper>
  );
}

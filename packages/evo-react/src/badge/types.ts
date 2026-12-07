import type { ComponentProps } from "react";

export type EvoBadgeProps = Omit<
  ComponentProps<"span">,
  "role" | "aria-label" | "children"
> & {
  /**
   * Count displayed in the badge. Values greater than 99 display as `99+`;
   * zero and negative values render nothing. Omit to show an empty indicator.
   */
  number?: number | string;
  /**
   * Defaults to `"img"`. Pass `null` to render without a role.
   */
  role?: ComponentProps<"span">["role"] | null;
  /**
   * Descriptive label for what the badge represents, such as `"5 unread items"`.
   * English default to be overridden is `"notification"` when `number` is omitted,
   * or `"{number} notifications"` otherwise. Pass `null` explicitly _only_ if
   * alternative accessibility information is present.
   */
  a11yText: string | null;
};

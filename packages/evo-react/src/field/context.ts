import { createContext, use } from "react";
import type { FieldLayoutType } from "./types";

export const FieldLayoutContext = createContext<FieldLayoutType>("inline");

export const FloatingLabelContext = createContext<{ static: boolean } | null>(
  null,
);

/**
 * Returns the placeholder for a control: its own, or `" "` inside an
 * `EvoFloatingLabel`, which Skin needs to tell when the control is empty.
 */
export function useFloatingLabelPlaceholder(placeholder?: string) {
  return placeholder ?? (use(FloatingLabelContext) ? " " : undefined);
}

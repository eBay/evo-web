import { useSyncExternalStore } from "react";
import type { DayISO } from "../calendar/types";
import { toISO } from "./dates";

const subscribe = () => () => {};

function getUserToday() {
  const now = new Date();
  return toISO(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}

function getUTCToday() {
  return toISO(new Date());
}

/**
 * Today on the user's clock. Server renders and hydration use today in UTC,
 * which they agree on in any time zone, then the browser switches to the user's.
 */
export function useToday(): DayISO {
  return useSyncExternalStore(subscribe, getUserToday, getUTCToday);
}

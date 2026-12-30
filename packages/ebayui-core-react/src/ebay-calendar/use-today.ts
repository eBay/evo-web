import { useSyncExternalStore } from "react";
import { toISO, toLocalISO } from "../utils/dates/date-utils";
import type { DayISO } from "./date-utils";

const subscribe = () => () => {};

function getUserToday() {
    return toLocalISO(new Date());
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

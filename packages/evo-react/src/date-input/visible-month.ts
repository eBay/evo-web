import { useState } from "react";
import type { MonthISO } from "../calendar";
import { useToday } from "../utils/use-today";
import type { DateInputRange, DateInputValue } from "./types";

export function monthFromValue(
  value: DateInputValue | DateInputRange | undefined,
): MonthISO | undefined {
  if (!value) {
    return undefined;
  }

  if (typeof value === "string") {
    return isoMonth(value);
  }

  return isoMonth(value.from || value.to);
}

function isoMonth(value?: string) {
  return value && /^\d{4}-\d{2}/.test(value)
    ? (value.slice(0, 7) as MonthISO)
    : undefined;
}

export function useFollowSelectedMonth(
  selectedMonth: MonthISO | undefined,
  controlledVisibleMonth: MonthISO | undefined,
  defaultVisibleMonth: MonthISO | undefined,
  open: boolean,
) {
  const todayMonth = useToday().slice(0, 7) as MonthISO;
  const [visibleMonth, setVisibleMonth] = useState<MonthISO | undefined>(
    controlledVisibleMonth ?? selectedMonth ?? defaultVisibleMonth,
  );
  const [prevSelectedMonth, setPrevSelectedMonth] = useState(selectedMonth);

  if (
    controlledVisibleMonth === undefined &&
    !open &&
    selectedMonth &&
    selectedMonth !== prevSelectedMonth
  ) {
    setPrevSelectedMonth(selectedMonth);
    setVisibleMonth(selectedMonth);
  }

  return {
    visibleMonth: controlledVisibleMonth ?? visibleMonth ?? todayMonth,
    setVisibleMonth,
  };
}

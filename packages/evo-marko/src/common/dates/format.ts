import {
  type DateField,
  type DayISO,
  getDateParts,
  localeDefault,
} from "./date-utils";

const SIZES: Record<DateField, number> = { year: 4, month: 2, day: 2 };

function layout(locale?: string) {
  const fields: DateField[] = [];
  const literals = [""];
  for (const { type, value } of getDateParts(locale)) {
    if (type === "literal") {
      literals[literals.length - 1] += value;
    } else {
      fields.push(type);
      literals.push("");
    }
  }
  return { fields, literals };
}

function assemble(parts: string[], literals: string[]) {
  return literals[0] + parts.map((part, i) => part + literals[i + 1]).join("");
}

// A digit that can't start a two-digit month or day completes it, as in 9/.
function isDone(digits: string, field: DateField) {
  return (
    digits.length >= SIZES[field] ||
    (field === "month" && +digits > 1) ||
    (field === "day" && +digits > 3)
  );
}

export function parse(text: string, locale?: string): DayISO | null {
  const numbers: string[] = text.match(/\d+/g) ?? [];
  if (numbers.length !== 3) return null;

  // A four-digit first part is ISO, unless the locale starts with the year too.
  const order = layout(locale).fields;
  const fields: DateField[] =
    numbers[0].length === 4 && order[0] !== "year"
      ? ["year", "month", "day"]
      : order;
  const year = numbers[fields.indexOf("year")];
  if (
    (year.length !== 2 && year.length !== 4) ||
    numbers.some((n, i) => n.length > SIZES[fields[i]])
  ) {
    return null;
  }
  const parsed = {} as Record<DateField, number>;
  fields.forEach((field, i) => (parsed[field] = +numbers[i]));

  if (year.length === 2) {
    // 2-digit year: if year is less than 50, assume 2000s, otherwise 1900s
    parsed.year += parsed.year < 50 ? 2000 : 1900;
  }

  const iso =
    `${padStart(parsed.year, 4)}-${padStart(parsed.month, 2)}-${padStart(parsed.day, 2)}` as DayISO;
  const date = new Date(iso);
  if (isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== iso) {
    return null;
  }
  return iso;
}

export function format(date: DayISO, locale?: string) {
  if (!/^\d\d\d\d-\d\d-\d\d$/g.test(date)) {
    return "";
  }

  const [year, month, day] = date.split("-");
  const values = { year, month, day };
  const { fields, literals } = layout(locale);
  return assemble(
    fields.map((field) => values[field]),
    literals,
  );
}

// Repeats the initial of the field's localized name, as in JJ/MM/AAAA. Scripts
// without letter case have no such convention, so they use English letters.
function placeholderPart(field: DateField, locale?: string) {
  locale = localeDefault(locale);
  const names = new Intl.DisplayNames(locale, { type: "dateTimeField" });
  const initial = [...names.of(field)!][0].toLocaleUpperCase(locale);
  const letter =
    initial === initial.toLocaleLowerCase(locale)
      ? field[0].toUpperCase()
      : initial;
  return letter.repeat(SIZES[field]);
}

export function placeholder(locale?: string) {
  const { fields, literals } = layout(locale);
  return assemble(
    fields.map((field) => placeholderPart(field, locale)),
    literals,
  );
}

function typeDigit(text: string, digit: string, locale?: string) {
  const { fields, literals } = layout(locale);
  const runs: string[] = text.match(/\d+/g) ?? [];
  const endsInDigit = /\d$/.test(text);
  let slot = endsInDigit ? runs.length - 1 : runs.length;
  let digits = endsInDigit ? runs[slot] + digit : digit;
  let insert = digit;
  if (endsInDigit && slot < 2 && isDone(runs[slot], fields[slot])) {
    insert = literals[slot + 1] + digit;
    slot++;
    digits = digit;
  }
  return slot < 2 && isDone(digits, fields[slot])
    ? insert + literals[slot + 1]
    : insert;
}

function endsWithSeparator(text: string, locale?: string) {
  const runs = text.match(/\d+/g)?.length ?? 0;
  return runs > 0 && runs < 3 && text.endsWith(layout(locale).literals[runs]);
}

// Deleting one separator between two parts deletes the digit past it instead.
export function deleteAcrossSeparator(
  text: string,
  at: number,
  forward: boolean,
) {
  const separator = forward ? at : at - 1;
  if (!/\d\D\d/.test(text.slice(separator - 1, separator + 2))) return;
  const digit = forward ? separator + 1 : separator - 1;
  return text.slice(0, digit) + text.slice(digit + 1);
}

function typeAtEnd(previous: string, char: string, locale?: string) {
  if (/\d/.test(char)) return previous + typeDigit(previous, char, locale);
  if (!/\p{L}/u.test(char) && endsWithSeparator(previous, locale)) {
    return previous;
  }
}

function deleteAtEnd(next: string, previous: string, locale?: string) {
  if (endsWithSeparator(previous, locale)) return next.replace(/\d\D*$/, "");
}

function mergesParts(next: string, previous: string) {
  let i = 0;
  while (i < next.length && next[i] === previous[i]) i++;
  return (
    previous.slice(i + 1) === next.slice(i) &&
    /\D/.test(previous[i]) &&
    /^\d\d$/.test(next.slice(i - 1, i + 1))
  );
}

// No single deletion may merge two parts, or the date would read differently.
export function mask(next: string, previous: string, locale?: string) {
  if (next.slice(0, -1) === previous) {
    return typeAtEnd(previous, next.slice(-1), locale) ?? next;
  }
  if (next === previous.slice(0, -1)) {
    return deleteAtEnd(next, previous, locale) ?? next;
  }
  return mergesParts(next, previous) ? previous : next;
}

export function remainingFormat(text: string, locale?: string) {
  const { fields, literals } = layout(locale);
  const runs: string[] = text.match(/\d+/g) ?? [];
  if (
    !runs.length ||
    runs.length > 3 ||
    /\p{L}/u.test(text) ||
    runs.some((run, i) => run.length > SIZES[fields[i]])
  ) {
    return undefined;
  }
  const last = runs.length - 1;
  let rest = "";
  if (/\d$/.test(text)) {
    if (!isDone(runs[last], fields[last])) {
      rest = placeholderPart(fields[last], locale).slice(runs[last].length);
    }
    rest += literals[last + 1];
  }
  for (let i = runs.length; i < 3; i++) {
    rest += placeholderPart(fields[i], locale) + literals[i + 1];
  }
  return rest;
}

function padStart(num: number, digits: number) {
  return String(num).padStart(digits, "0");
}

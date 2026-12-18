import { describe, expect, it } from "vitest";
import {
  deleteAcrossSeparator,
  format,
  mask,
  parse,
  placeholder,
  remainingFormat,
} from "../format";

describe("parse", () => {
  it.each([
    ["12/08/2024", "en-US", "2024-12-08"],
    ["12-8-24", "en-US", "2024-12-08"],
    ["8.12.99", "de-DE", "1999-12-08"],
    ["2024-12-08", "de-DE", "2024-12-08"],
    ["2024-08-12", "ky", "2024-12-08"],
    ["02/31/2024", "en-US", null],
    ["112/08/2024", "en-US", null],
    ["12/08/202", "en-US", null],
    ["12/08", "en-US", null],
  ])("reads %s in %s as %s", (text, locale, iso) => {
    expect(parse(text, locale)).toBe(iso);
  });
});

describe("format and placeholder", () => {
  it.each([
    ["en-US", "12/08/2024", "MM/DD/YYYY"],
    ["de-DE", "08.12.2024", "TT.MM.JJJJ"],
    ["ja-JP", "2024/12/08", "YYYY/MM/DD"],
  ])("in %s show %s and %s", (locale, text, hint) => {
    expect(format("2024-12-08", locale)).toBe(text);
    expect(placeholder(locale)).toBe(hint);
  });
});

describe("mask", () => {
  it.each([
    ["adds a separator after a complete part", "1", "12", "12/"],
    ["completes a month that can't take a second digit", "", "4", "4/"],
    ["completes a day that can't take a second digit", "12/", "12/5", "12/5/"],
    ["doesn't repeat a separator it added", "12/", "12//", "12/"],
    ["removes an added separator with the digit before it", "12/", "12", "1"],
    ["won't merge two parts", "12/08/2024", "1208/2024", "12/08/2024"],
    ["leaves other edits alone", "12/08/2024", "12/0/2024", "12/0/2024"],
  ])("%s", (_, previous, next, masked) => {
    expect(mask(next, previous, "en-US")).toBe(masked);
  });
});

describe("deleteAcrossSeparator", () => {
  it.each([
    ["Backspace after a separator", 3, false, "1/08/2024"],
    ["Delete before a separator", 2, true, "12/8/2024"],
    ["Backspace inside a part", 2, false, undefined],
  ])("%s", (_, at, forward, result) => {
    expect(deleteAcrossSeparator("12/08/2024", at, forward)).toBe(result);
  });
});

describe("remainingFormat", () => {
  it.each([
    ["12/0", "D/YYYY"],
    ["12/", "DD/YYYY"],
    ["4/", "DD/YYYY"],
    ["", undefined],
    ["12/08/2024", ""],
  ])("after %s is %s", (text, rest) => {
    expect(remainingFormat(text, "en-US")).toBe(rest);
  });
});

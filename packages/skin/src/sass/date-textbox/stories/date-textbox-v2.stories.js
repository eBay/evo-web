import { hydrateEveryRender } from "../../calendar/stories/calendar-v2-interactive.js";
import { createDatePicker } from "./date-textbox-v2-interactive.js";
import { dateField, dateFormat } from "./date-textbox-v2-markup.js";

const localeNames = {
    "en-US": "English (US): MM/DD/YYYY, weeks start Sunday",
    "en-GB": "English (UK): DD/MM/YYYY, weeks start Monday",
    "de-DE": "German: DD.MM.YYYY, weeks start Monday",
    "ja-JP": "Japanese: YYYY/MM/DD, weeks start Sunday",
};

const defaults = {
    label: "Time period",
    startLabel: "Start",
    endLabel: "End",
    type: "single",
    calendarLayout: "double",
    size: "large",
    layout: "floating",
    locale: "en-US",
};

export default {
    title: "Skin/Date Textbox/V2",
    args: defaults,
    argTypes: {
        label: {
            type: { name: "string", required: true },
            control: "text",
            description: "Field label for a single date. Always required",
        },
        startLabel: {
            type: { name: "string", required: true },
            control: "text",
            description: "Label of the first field in range mode",
        },
        endLabel: {
            type: { name: "string", required: true },
            control: "text",
            description: "Label of the second field in range mode",
        },
        type: {
            control: "inline-radio",
            options: ["single", "range"],
            description:
                "One date, or a start and end date in two fields. The calendar button sits in the last field",
        },
        calendarLayout: {
            control: "inline-radio",
            options: ["single", "double"],
            description:
                "One or two calendar months. Applies to range mode only; single mode always opens one month",
        },
        size: { control: "inline-radio", options: ["large", "medium"] },
        layout: {
            control: "inline-radio",
            options: ["floating", "stacked"],
            description: "Label inside the field, or above it",
        },
        error: {
            control: "text",
            description:
                "Message shown when a typed date is invalid. It replaces the format helper text. Defaults to the format helper text",
        },
        locale: {
            control: "select",
            options: Object.keys(localeNames),
            labels: localeNames,
            description:
                "Date order, separator, helper text, calendar month and weekday names, and first day of the week",
        },
    },
};

const text = (value, fallback) => value?.trim() || fallback;

const staticField = (args, locale) =>
    dateField({
        id: `date-textbox-v2-${locale}`,
        fields:
            args.type === "range"
                ? [
                      { label: text(args.startLabel, defaults.startLabel) },
                      { label: text(args.endLabel, defaults.endLabel) },
                  ]
                : [{ label: text(args.label, defaults.label) }],
        size: args.size,
        layout: args.layout,
        format: dateFormat(locale),
    });

const picker = (args, locale) =>
    createDatePicker({
        mode: args.type,
        layout: args.calendarLayout,
        size: args.size,
        labelLayout: args.layout,
        label: text(args.label, defaults.label),
        startLabel: text(args.startLabel, defaults.startLabel),
        endLabel: text(args.endLabel, defaults.endLabel),
        locale,
        error: args.error?.trim(),
    });

const localeCaption = (locale) =>
    `<p style="margin: 0 0 8px; font: var(--typography-caption); color: var(--color-foreground-secondary)">${localeNames[locale]}</p>`;

export const interactive = (args) => {
    const options = { ...defaults, ...args };
    return `<div style="min-height: 560px">${staticField(options, options.locale)}</div>`;
};
interactive.decorators = [
    hydrateEveryRender(({ canvasElement, args }) => {
        const options = { ...defaults, ...args };
        const wrapper = canvasElement.firstElementChild;
        wrapper.replaceChildren(picker(options, options.locale));
    }),
];

const localeList = Object.keys(localeNames);

export const locales = (args) => {
    const options = { ...defaults, ...args };
    return `<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 32px; min-height: 900px">${localeList
        .map(
            (locale) =>
                `<div data-locale="${locale}">${localeCaption(locale)}${staticField(options, locale)}</div>`,
        )
        .join("")}</div>`;
};
locales.decorators = [
    hydrateEveryRender(({ canvasElement, args }) => {
        const options = { ...defaults, ...args };
        canvasElement.querySelectorAll("[data-locale]").forEach((cell) => {
            cell.lastElementChild.replaceWith(
                picker(options, cell.dataset.locale),
            );
        });
    }),
];
locales.parameters = { controls: { exclude: ["locale"] } };

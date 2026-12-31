import { icon } from "../../calendar/stories/calendar-v2-markup.js";

const partSpecs = {
    month: { mask: "MM", length: 2 },
    day: { mask: "DD", length: 2 },
    year: { mask: "YYYY", length: 4 },
};

export const dateFormat = (locale = "en-US") => {
    const parts = new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date(2026, 8, 1));
    const order = parts
        .filter(({ type }) => type in partSpecs)
        .map(({ type }) => type);
    const separator = parts.find(({ type }) => type === "literal").value.trim();
    return {
        order,
        separator,
        lengths: order.map((type) => partSpecs[type].length),
        pattern: order.map((type) => partSpecs[type].mask).join(separator),
    };
};

export const formatHelper = (format) => `Use format ${format.pattern}`;

export const helperMarkup = ({ id, text, invalid }) =>
    `<span class="date-textbox__helper" id="${id}-helper">${invalid ? icon("attention-filled") : ""}${text}</span>`;

const fieldMarkup = (
    { label, value = "" },
    index,
    { id, layout, format, invalid, disabled, readonly, toggle },
) => {
    const inputId = `${id}-input-${index}`;
    const labelEl = `<label class="date-textbox__label" for="${inputId}">${label}</label>`;
    const boxClasses = ["textbox"];
    if (invalid) boxClasses.push("textbox--invalid");
    if (disabled) boxClasses.push("textbox--disabled");
    if (readonly) boxClasses.push("textbox--readonly");
    const inputAttrs = [
        `class="date-textbox__input"`,
        `id="${inputId}"`,
        `type="text"`,
        `inputmode="numeric"`,
        `autocomplete="off"`,
        `placeholder="${format.pattern}"`,
        `value="${value}"`,
        `aria-describedby="${id}-helper"`,
        `data-index="${index}"`,
    ];
    if (invalid) inputAttrs.push('aria-invalid="true"');
    if (disabled) inputAttrs.push("disabled");
    if (readonly) inputAttrs.push("readonly");

    return `
        <span class="date-textbox__field">
            ${layout === "stacked" ? labelEl : ""}
            <span class="${boxClasses.join(" ")}">
                <span class="date-textbox__content">
                    ${layout === "floating" ? labelEl : ""}
                    <input ${inputAttrs.join(" ")}>
                </span>${
                    toggle
                        ? `
                <button class="icon-button icon-button--small" type="button" data-action="toggle" aria-label="${toggle}" aria-haspopup="dialog" aria-expanded="false"${disabled || readonly ? " disabled" : ""}>${icon("calendar")}</button>`
                        : ""
                }
            </span>
        </span>`;
};

/**
 * `fields` holds one entry for a single date, or two (start, end) for a
 * range. The calendar button sits in the last field.
 */
export const dateField = ({
    id,
    fields,
    size,
    layout,
    format,
    invalid = [],
    error,
    disabled,
    readonly,
}) => {
    const rootClasses = ["date-textbox", "date-textbox--v2"];
    if (size === "medium") rootClasses.push("date-textbox--medium");
    if (layout === "stacked") rootClasses.push("date-textbox--stacked");
    const range = fields.length > 1;
    const showError = Boolean(error) && invalid.some(Boolean);

    return `
<span class="${rootClasses.join(" ")}">
    <span class="date-textbox__fields">${fields
        .map((field, index) =>
            fieldMarkup(field, index, {
                id,
                layout,
                format,
                invalid: invalid[index],
                disabled,
                readonly,
                toggle:
                    index === fields.length - 1 &&
                    (range ? "Choose dates" : "Choose date"),
            }),
        )
        .join("")}
    </span>
    ${helperMarkup({ id, text: showError ? error : formatHelper(format), invalid: showError })}
</span>`;
};

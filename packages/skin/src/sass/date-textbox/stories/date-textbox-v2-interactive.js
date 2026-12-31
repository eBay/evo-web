import { toKey } from "../../calendar/stories/calendar-v2-markup.js";
import { createCalendar } from "../../calendar/stories/calendar-v2-interactive.js";
import {
    dateField,
    dateFormat,
    formatHelper,
    helperMarkup,
} from "./date-textbox-v2-markup.js";

const autoFormat = (value, { lengths, separator }) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    const parts = [];
    let rest = digits;
    for (const length of lengths) {
        if (!rest) break;
        parts.push(rest.slice(0, length));
        rest = rest.slice(length);
    }
    return parts.join(separator);
};

const parseDate = (text, format) => {
    if (!text) return { empty: true };
    const digits = text.replace(/\D/g, "");
    if (digits.length !== 8) return { invalid: true };
    const parts = {};
    let offset = 0;
    format.order.forEach((type, i) => {
        parts[type] = Number(digits.slice(offset, offset + format.lengths[i]));
        offset += format.lengths[i];
    });
    const { month, day, year } = parts;
    if (month < 1 || month > 12 || day < 1 || year < 1) {
        return { invalid: true };
    }
    if (day > new Date(year, month, 0).getDate()) return { invalid: true };
    return { key: toKey(year, month - 1, day) };
};

const keyToText = (key, { order, separator }) => {
    if (!key) return "";
    const [year, month, day] = key.split("-");
    const parts = { year, month, day };
    return order.map((type) => parts[type]).join(separator);
};

let uid = 0;

/**
 * Prototype-only behavior for the Date Textbox V2 stories; production
 * behavior belongs in Marko/React.
 */
export function createDatePicker({
    mode = "single",
    layout = "single",
    size = "large",
    labelLayout = "floating",
    label = "Date",
    startLabel = "Start",
    endLabel = "End",
    locale = "en-US",
    error = "",
}) {
    const format = dateFormat(locale);
    const errorText = error || formatHelper(format);
    const id = `date-textbox-v2-interactive-${uid++}`;
    const range = mode === "range";
    const labels = range ? [startLabel, endLabel] : [label];
    const committed = labels.map(() => null);
    const invalid = labels.map(() => false);
    const fresh = labels.map(() => false);
    let open = false;
    let calendar = null;

    const root = document.createElement("div");
    root.innerHTML = dateField({
        id,
        fields: labels.map((text) => ({ label: text })),
        size,
        layout: labelLayout,
        format,
    });
    const field = root.querySelector(".date-textbox--v2");
    const inputs = [...field.querySelectorAll(".date-textbox__input")];
    const boxes = inputs.map((input) => input.closest(".textbox"));
    const toggle = field.querySelector('[data-action="toggle"]');

    function renderStatus() {
        const showError = invalid.some(Boolean);
        inputs.forEach((input, i) => {
            boxes[i].classList.toggle("textbox--invalid", invalid[i]);
            if (invalid[i]) input.setAttribute("aria-invalid", "true");
            else input.removeAttribute("aria-invalid");
        });
        field.querySelector(".date-textbox__helper").outerHTML = helperMarkup({
            id,
            text: showError ? errorText : formatHelper(format),
            invalid: showError,
        });
        boxes.at(-1).classList.toggle("textbox--focus", open);
        toggle.setAttribute("aria-expanded", String(open));
    }

    const typed = () => inputs.map((input) => parseDate(input.value, format));

    function showCommitted() {
        inputs.forEach((input, i) => {
            input.value = keyToText(committed[i], format);
        });
    }

    function commit() {
        const results = typed();
        results.forEach((result, i) => {
            invalid[i] = Boolean(result.invalid);
            if (!result.invalid) committed[i] = result.key || null;
        });
        if (
            range &&
            committed[0] &&
            committed[1] &&
            committed[0] > committed[1]
        ) {
            committed.reverse();
        }
        inputs.forEach((input, i) => {
            if (!invalid[i]) input.value = keyToText(committed[i], format);
        });
        renderStatus();
    }

    function discard() {
        invalid.fill(false);
        showCommitted();
        if (open) close();
        else renderStatus();
    }

    function syncCalendar() {
        if (!open) return;
        const [first, second = {}] = typed();
        if (!first.key) return;
        calendar.setSelection({ start: first.key, end: second.key || null });
    }

    function openCalendar() {
        const [first, second = {}] = typed();
        open = true;
        calendar = createCalendar({
            mode,
            layout: range ? layout : "single",
            locale,
            value: first.key
                ? { start: first.key, end: second.key || null }
                : { start: committed[0], end: committed[1] || null },
            onApply(value) {
                if (value) {
                    committed[0] = value.start;
                    if (range) committed[1] = value.end || null;
                }
                invalid.fill(false);
                showCommitted();
                close();
            },
            onCancel: discard,
        });
        field.insertAdjacentHTML(
            "beforeend",
            `<div class="date-textbox__popover" role="dialog" aria-label="${range ? "Choose dates" : "Choose date"}"></div>`,
        );
        field.querySelector(".date-textbox__popover").append(calendar.el);
        renderStatus();
        calendar.focus();
    }

    function close() {
        open = false;
        calendar = null;
        field.querySelector(".date-textbox__popover")?.remove();
        renderStatus();
        toggle.focus();
    }

    toggle.addEventListener("click", () => {
        if (open) discard();
        else openCalendar();
    });

    inputs.forEach((input, i) => {
        input.addEventListener("focus", () => {
            fresh[i] = true;
        });

        input.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                if (open || input.value !== keyToText(committed[i], format)) {
                    event.preventDefault();
                    discard();
                }
                return;
            }
            if (event.key === "Enter") {
                event.preventDefault();
                commit();
                if (open) close();
                return;
            }
            if (
                fresh[i] &&
                event.key.length === 1 &&
                !event.ctrlKey &&
                !event.metaKey &&
                !event.altKey
            ) {
                input.value = "";
            }
            fresh[i] = false;
        });

        input.addEventListener("input", () => {
            input.value = autoFormat(input.value, format);
            syncCalendar();
        });

        input.addEventListener("blur", () => {
            if (open) return;
            commit();
        });
    });

    renderStatus();
    return root;
}

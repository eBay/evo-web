import type { WithNormalizedProps } from "../../global";

export interface TextboxEvent {
    originalEvent: Event;
    value: string;
}

export interface TextboxInput extends Omit<Marko.HTML.Input, `on${string}`> {
    multiline?: boolean;
    type?: Marko.HTML.Input["type"];
    "input-size"?: "regular" | "large";
    fluid?: boolean;
    /** @deprecated A floating label over a textarea is opaque without it */
    "opaque-label"?: boolean;
    "floating-label"?: string;
    "floating-label-static"?: boolean;
    "prefix-icon"?: Marko.AttrTag<{ renderBody: Marko.Body }>;
    "prefix-text"?: Marko.AttrTag<{ renderBody: Marko.Body }>;
    "postfix-text"?: Marko.AttrTag<{ renderBody: Marko.Body }>;
    "postfix-icon"?: Marko.AttrTag<{ renderBody: Marko.Body }>;
    invalid?: boolean;
    "button-aria-label"?: Marko.HTMLAttributes["aria-label"];
    /** @deprecated Floating labels no longer initialize; this fires on mount and update */
    "on-floating-label-init"?: () => void;
    "on-keydown"?: (event: TextboxEvent) => void;
    "on-keypress"?: (event: TextboxEvent) => void;
    "on-keyup"?: (event: TextboxEvent) => void;
    "on-change"?: (event: TextboxEvent) => void;
    "on-input-change"?: (event: TextboxEvent) => void;
    "on-focus"?: (event: TextboxEvent) => void;
    "on-blur"?: (event: TextboxEvent) => void;
    "on-invalid"?: (event: TextboxEvent) => void;
    "on-button-click"?: (event: TextboxEvent) => void;
    // Fields in textarea that aren't in input that we need to include
    autocorrect?: Marko.HTML.TextArea["autocorrect"];
    cols?: Marko.HTML.TextArea["cols"];
    rows?: Marko.HTML.TextArea["rows"];
}

export interface Input extends WithNormalizedProps<TextboxInput> {}

class Textbox extends Marko.Component<Input> {
    onMount() {
        this._emitFloatingLabelInit();
    }

    onUpdate() {
        this._emitFloatingLabelInit();
    }

    focus() {
        (this.getEl("input") as HTMLInputElement).focus();
    }

    /** Can be removed after `:has` is fully supported */
    onFocus(e: FocusEvent, el: HTMLInputElement) {
        this.forwardEvent("focus", e, el);
        el.parentElement?.classList.add("textbox--focus");
    }

    /** Can be removed after `:has` is fully supported */
    onBlur(e: FocusEvent, el: HTMLInputElement) {
        this.forwardEvent("blur", e, el);
        el.parentElement?.classList.remove("textbox--focus");
    }

    _emitFloatingLabelInit() {
        if (this.input.floatingLabel && !this.input.floatingLabelStatic) {
            this.emit("floating-label-init");
        }
    }

    forwardEvent(
        eventName: string,
        originalEvent: Event,
        el: HTMLInputElement | HTMLTextAreaElement | HTMLButtonElement,
    ) {
        this.emit(eventName, {
            originalEvent,
            value: (el || this.el?.querySelector("input, textarea"))?.value,
        } satisfies TextboxEvent);
    }
}

export default Textbox;

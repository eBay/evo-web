import type { WithNormalizedProps } from "../../global";

export interface Option extends Omit<Marko.HTML.Option, `on${string}`> {
    optgroup?: string;
    text?: string;
}

interface SelectInput extends Omit<Marko.HTML.Select, `on${string}`> {
    option?: Marko.AttrTag<Option>;
    "floating-label"?: string;
    "is-large"?: boolean;
    borderless?: boolean;
    fluid?: boolean;
    "on-change"?: (event: {
        index: number;
        selected: string[];
        el: HTMLOptionElement;
    }) => void;
    /** @deprecated Floating labels no longer initialize; this fires on mount and update */
    "on-floating-label-init"?: () => void;
}

export interface Input extends WithNormalizedProps<SelectInput> {}

export interface State {
    selectedIndex: number;
}

class Select extends Marko.Component<Input, State> {
    get selectId() {
        return this.input.id || this.getElId("select");
    }

    handleChange(event: Event | { target: { selectedIndex: number } }) {
        const { selectedIndex } = event.target as HTMLSelectElement;
        const el = this.getEls("option")[selectedIndex];
        const option = [...(this.input.option || [])][selectedIndex];

        this.state.selectedIndex = selectedIndex;

        // TODO: we should not cast the selected value to a string here, but this is a breaking change.
        this.emit("change", {
            index: selectedIndex,
            selected: [String(option.value)],
            el,
        });
    }

    handleFloatingLabelInit() {
        this.emit("floating-label-init");
    }

    onCreate() {
        this.state = { selectedIndex: 0 };
    }

    onInput(input: Input) {
        this.state.selectedIndex = 0;
        let i = 0;
        for (const option of input.option || []) {
            if (option.selected) {
                this.state.selectedIndex = i;
                break;
            }
            i++;
        }
    }

    onMount() {
        this._emitFloatingLabelInit();

        const parentForm = this.el!.closest("form");
        if (parentForm) {
            const { selectedIndex } = document.getElementById(
                this.selectId,
            ) as HTMLSelectElement;
            this.subscribeTo(parentForm).on("reset", () => {
                this.handleChange({ target: { selectedIndex } });
            });
        }
    }

    onUpdate() {
        this._emitFloatingLabelInit();
    }

    _emitFloatingLabelInit() {
        if (this.input.floatingLabel) {
            this.handleFloatingLabelInit();
        }
    }
}

export default Select;

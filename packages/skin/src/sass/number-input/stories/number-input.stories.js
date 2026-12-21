export default { title: "Skin/Number Input/Base" };

export const base = () => `
<span class="number-input">
    <span class="textbox">
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__decrement"
            tabindex="-1"
            aria-hidden="true"
            type="button"
            disabled
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-remove-24"/>
            </svg>
        </button>

        <input
            aria-label="Number input"
            class="textbox__control"
            type="text"
            inputmode="numeric"
            role="spinbutton"
            aria-valuenow="0"
            aria-valuemin="0"
            value="0"
        >
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__increment"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-add-24"/>
            </svg>
        </button>
    </span>
</span>
`;

export const fluid = () => `
<span class="number-input">
    <span class="textbox textbox--fluid">
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__decrement"
            tabindex="-1"
            aria-hidden="true"
            type="button"
            disabled
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-remove-24"/>
            </svg>
        </button>

        <input
            aria-label="Number input"
            class="textbox__control"
            type="text"
            inputmode="numeric"
            role="spinbutton"
            aria-valuenow="0"
            aria-valuemin="0"
            value="0"
        >
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__increment"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-add-24"/>
            </svg>
        </button>
    </span>
</span>
`;

export const large = () => `
<span class="number-input">
    <span class="textbox textbox--large">
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__decrement"
            tabindex="-1"
            aria-hidden="true"
            type="button"
            disabled
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-remove-24"/>
            </svg>
        </button>

        <input
            aria-label="Number input"
            class="textbox__control"
            type="text"
            inputmode="numeric"
            role="spinbutton"
            aria-valuenow="0"
            aria-valuemin="0"
            value="0"
        >
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__increment"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-add-24"/>
            </svg>
        </button>
    </span>
</span>
`;

export const withDeleteHidden = () => `
<span class="number-input">
    <span class="textbox">
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__decrement"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-remove-24"/>
            </svg>
        </button>
        <input
            aria-label="Number input"
            class="textbox__control"
            type="text"
            inputmode="numeric"
            role="spinbutton"
            aria-valuenow="2"
            aria-valuemin="1"
            value="2"
        >
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__delete"
            type="button"
            aria-label="Delete item"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-delete-24"></use>
            </svg>
        </button>

        <button
            class="icon-button icon-button--small icon-button--transparent number-input__increment"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-add-24"/>
            </svg>
        </button>
    </span>
</span>
`;

export const withDeleteShown = () => `
<span class="number-input number-input--show-delete">
    <span class="textbox">
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__decrement"
            aria-hidden="true"
            type="button"
            disabled
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-remove-24"/>
            </svg>
        </button>
        <input
            aria-label="Number input"
            class="textbox__control"
            type="text"
            inputmode="numeric"
            role="spinbutton"
            aria-valuenow="1"
            aria-valuemin="1"
            value="1"
        >
        <button
            class="icon-button icon-button--small icon-button--transparent number-input__delete"
            type="button"
            aria-label="Delete item"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-delete-24"/>
            </svg>
        </button>

        <button
            class="icon-button icon-button--small icon-button--transparent number-input__increment"
            aria-hidden="true"
            type="button"
            tabindex="-1"
        >
            <svg
                aria-hidden="true"
                class="icon icon--24"
                width="24"
                height="24"
            >
                <use href="#icon-add-24"/>
            </svg>
        </button>
    </span>
</span>
`;

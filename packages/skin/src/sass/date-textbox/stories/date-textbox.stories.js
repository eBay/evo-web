export default { title: "Skin/Date Textbox" };

export const base = () => `
<span class="date-textbox">
    <span class="textbox">
        <input class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const disabled = () => `
<span class="date-textbox textbox--disabled">
    <span class="textbox">
        <input class="textbox__control" placeholder="YYYY-MM-DD" type="text" disabled />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar" disabled>
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const textSpacing = () => `
<span class="date-textbox demo-a11y-text-spacing">
    <span class="textbox">
        <input class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const range = () => `
<span class="date-textbox">
    <span class="textbox">
        <input class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
    </span>
    <span class="textbox">
        <input class="textbox__control" placeholder="YYYY-MM-DD" type="text" />
        <button class="icon-button icon-button--transparent" type="button" aria-label="Calendar">
            <svg aria-hidden="true" class="icon icon--24" width="16" height="16">
                <use href="#icon-calendar-24"></use>
            </svg>
        </button>
    </span>
</span>
`;

export const field = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field">Purchase date</label>
        <span class="textbox">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field" class="date-textbox__input" aria-describedby="field-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldWithValue = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-value">Purchase date</label>
        <span class="textbox">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/08/2024">
                    <input id="field-value" class="date-textbox__input" aria-describedby="field-value-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                    <span id="field-value-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldPartlyTyped = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-typed">Purchase date</label>
        <span class="textbox">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/0D/YYYY">
                    <input id="field-typed" class="date-textbox__input" aria-describedby="field-typed-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/0" />
                    <span id="field-typed-format" hidden>MM/DD/YYYY</span>
                    <span class="date-textbox__ghost" aria-hidden="true"><span>12/0</span>D/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldInvalid = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label floating-label__label--invalid" for="field-invalid">Purchase date</label>
        <span class="textbox textbox--invalid">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="99/99/9999">
                    <input id="field-invalid" class="date-textbox__input" aria-describedby="field-invalid-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="99/99/9999" aria-invalid="true" />
                    <span id="field-invalid-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldDisabled = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label floating-label__label--disabled" for="field-disabled">Purchase date</label>
        <span class="textbox textbox--disabled">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-disabled" class="date-textbox__input" aria-describedby="field-disabled-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" disabled />
                    <span id="field-disabled-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar" disabled>
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldReadonly = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-readonly">Purchase date</label>
        <span class="textbox textbox--readonly">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/08/2024">
                    <input id="field-readonly" class="date-textbox__input" aria-describedby="field-readonly-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" readonly />
                    <span id="field-readonly-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar" disabled>
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldRange = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-range-start">Purchase dates</label>
        <span class="textbox" role="group" aria-label="Purchase dates">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-range-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-range-start-format" hidden>MM/DD/YYYY</span>
                </span>
                <span class="date-textbox__separator" aria-hidden="true"> — </span>
                <span class="date-textbox__field" data-size="MM/DD/YYYY">
                    <input id="field-range-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" />
                    <span id="field-range-end-format" hidden>MM/DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldRangePartlyTyped = () => `
<span class="date-textbox">
    <span class="floating-label">
        <label class="floating-label__label" for="field-range-typed-start">Purchase dates</label>
        <span class="textbox" role="group" aria-label="Purchase dates">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/08/2024">
                    <input id="field-range-typed-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-typed-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                    <span id="field-range-typed-start-format" hidden>MM/DD/YYYY</span>
                </span>
                <span class="date-textbox__separator" aria-hidden="true"> — </span>
                <span class="date-textbox__field" data-size="12/DD/YYYY">
                    <input id="field-range-typed-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-typed-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/" />
                    <span id="field-range-typed-end-format" hidden>MM/DD/YYYY</span>
                    <span class="date-textbox__ghost" aria-hidden="true"><span>12/</span>DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export const fieldRangeRTL = () => `
<div dir="rtl">
    <span class="date-textbox">
        <span class="floating-label">
            <label class="floating-label__label" for="field-range-rtl-start">Purchase dates</label>
            <span class="textbox" role="group" aria-label="Purchase dates">
                <span class="textbox__control date-textbox__value">
                    <span class="date-textbox__field" data-size="12/08/2024">
                        <input id="field-range-rtl-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-rtl-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                        <span id="field-range-rtl-start-format" hidden>MM/DD/YYYY</span>
                    </span>
                    <span class="date-textbox__separator" aria-hidden="true"> — </span>
                    <span class="date-textbox__field" data-size="12/25/2024">
                        <input id="field-range-rtl-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-rtl-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/25/2024" />
                        <span id="field-range-rtl-end-format" hidden>MM/DD/YYYY</span>
                    </span>
                </span>
                <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                    <svg aria-hidden="true" class="icon icon--24">
                        <use href="#icon-calendar-24"></use>
                    </svg>
                </button>
            </span>
        </span>
    </span>
</div>
`;

export const fieldRangeTextSpacing = () => `
<span class="date-textbox demo-a11y-text-spacing">
    <span class="floating-label">
        <label class="floating-label__label" for="field-range-spacing-start">Purchase dates</label>
        <span class="textbox" role="group" aria-label="Purchase dates">
            <span class="textbox__control date-textbox__value">
                <span class="date-textbox__field" data-size="12/08/2024">
                    <input id="field-range-spacing-start" class="date-textbox__input" aria-label="Start" aria-describedby="field-range-spacing-start-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/08/2024" />
                    <span id="field-range-spacing-start-format" hidden>MM/DD/YYYY</span>
                </span>
                <span class="date-textbox__separator" aria-hidden="true"> — </span>
                <span class="date-textbox__field" data-size="12/DD/YYYY">
                    <input id="field-range-spacing-end" class="date-textbox__input" aria-label="End" aria-describedby="field-range-spacing-end-format" inputmode="numeric" autocomplete="off" placeholder="MM/DD/YYYY" value="12/" />
                    <span id="field-range-spacing-end-format" hidden>MM/DD/YYYY</span>
                    <span class="date-textbox__ghost" aria-hidden="true"><span>12/</span>DD/YYYY</span>
                </span>
            </span>
            <button class="icon-button icon-button--transparent" type="button" aria-label="Open calendar">
                <svg aria-hidden="true" class="icon icon--24">
                    <use href="#icon-calendar-24"></use>
                </svg>
            </button>
        </span>
    </span>
</span>
`;

export default { title: "Skin/Button/Secondary" };

export const textOnly = () =>
    '<button class="button button--secondary">Button</button>';

export const iconAndText = () => `
<button type="button" class="button button--secondary">
    <span class="button__cell">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true"><use href="#icon-close-16"></use></svg>
        <span>Button</span>
    </span>
</button>
`;

export const disabled = () => `
<button type="button" class="button button--secondary" disabled>
    <span class="button__cell">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true"><use href="#icon-close-16"></use></svg>
        <span>Button</span>
    </span>
</button>
`;

export const partiallyDisabled = () => `
<button type="button" class="button button--secondary" aria-disabled="true">
    <span class="button__cell">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true"><use href="#icon-close-16"></use></svg>
        <span>Button</span>
    </span>
</button>
`;

export const busy = () => `
<button class="button button--secondary" aria-label="Busy">
    <span class="button__cell">
        <span class="progress-spinner">
            <svg class="icon icon--24" aria-hidden="true">
                <use href="#icon-spinner-24"></use>
            </svg>
        </span>
    </span>
</button>
`;

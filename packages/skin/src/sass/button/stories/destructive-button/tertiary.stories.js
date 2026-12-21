export default { title: "Skin/Button/Destructive/Tertiary" };

export const textOnly = () =>
    '<button class="button button--tertiary button--destructive">Destructive Button</button>';

export const iconAndText = () => `
<button type="button" class="button button--tertiary button--destructive">
    <span class="button__cell">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true"><use href="#icon-close-16"></use></svg>
        <span>Destructive Button</span>
    </span>
</button>
`;

export const disabled = () => `
<button disabled class="button button--tertiary button--destructive">Destructive Button</button>
`;

export const disabledWithIcon = () => `
<button type="button" class="button button--tertiary button--destructive" disabled>
    <span class="button__cell">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true"><use href="#icon-close-16"></use></svg>
        <span>Destructive Button</span>
    </span>
</button>
`;

export const busy = () => `
<button class="button button--tertiary button--destructive" aria-label="Busy">
    <span class="progress-spinner">
        <svg aria-hidden="true" class="icon icon--24">
            <use href="#icon-spinner-24"></use>
        </svg>
    </span>
</button>
`;

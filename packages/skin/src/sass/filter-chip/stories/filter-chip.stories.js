export default { title: "Skin/Filter Chip/Base" };

export const button = () => `
<button class="filter-chip" type="button" aria-pressed="false">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football</span>
</button>
`;

export const buttonSelected = () => `
<button class="filter-chip" type="button" aria-pressed="true">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>

    <span class="filter-chip__text">Football</span>
</button>
`;

export const anchor = () => `
<a class="filter-chip" href="https://www.ebay.com">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>

    <span class="filter-chip__text">Football</span>
</a>
`;

export const anchorSelected = () => `
<a class="filter-chip filter-chip--selected" href="https://www.ebay.com">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>

    <span class="filter-chip__text">Football <span class="clipped">- Filter Applied</span></span>
</a>
`;

export const buttonDisabled = () => `
<button class="filter-chip" type="button" aria-pressed="false" disabled>
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football</span>
</button>
`;

export const buttonSelectedDisabled = () => `
<button class="filter-chip" type="button" aria-pressed="true" disabled>
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football</span>
</button>
`;

export const anchorDisabled = () => `
<a class="filter-chip">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football</span>
</a>
`;

export const anchorSelectedDisabled = () => `
<a class="filter-chip filter-chip--selected">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football <span class="clipped">- Filter Applied</span></span>
</a>
`;

export const RTL = () => `
<div dir="rtl">
    <button class="filter-chip" type="button" aria-pressed="false">
        <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
            <use href="#icon-sneaker-16"/>
        </svg>
        <span class="filter-chip__text">Football</span>
    </button>
</div>
`;

export const textSpacing = () => `
<button class="filter-chip demo-a11y-text-spacing" type="button" aria-pressed="false">
    <svg class="icon icon--16" width="16" height="16" aria-hidden="true">
        <use href="#icon-sneaker-16"/>
    </svg>
    <span class="filter-chip__text">Football</span>
</button>
`;

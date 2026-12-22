export default { title: "Skin/Menu Button/Cascade" };

export const RTL = () => `
<div dir="rtl">
    <span class="menu-button">
    <button class="button button--secondary" type="button" aria-expanded="true" aria-haspopup="true">
        <span class="button__cell">
            <span class="button__text">Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="menu-button__menu menu-button__menu--set-position">
        <div class="menu-button__items" role="menu">
            <div class="menu-button__item" role="menuitem" tabindex="0">
                <span>Item 10000</span>
            </div>
            <div class="menu-button__item" role="menuitem">
                <span>Item 20000</span>
            </div>
            <div class="menu-button__item" role="menuitem">
                <span>Item 30000</span>
            </div>
        </div>
    </div>
    </span>
</div>
`;

export const colour = () => `
<div style="color: purple">
    <span class="menu-button">
        <button class="button" aria-expanded="true" aria-haspopup="true" style="background-color: #6a29b9; color: white" type="button">
            <span class="button__cell">
                <span class="button__text">Button</span>
                <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                    <use href="#icon-chevron-down-12"></use>
                </svg>
            </span>
        </button>
        <div class="menu-button__menu menu-button__menu--set-position">
            <div class="menu-button__items" role="menu">
                <div class="menu-button__item" role="menuitem" tabindex="0">
                    <span>Item 10000</span>
                </div>
                <div class="menu-button__item" role="menuitem">
                    <span>Item 20000</span>
                </div>
                <div class="menu-button__item" role="menuitem">
                    <span>Item 30000</span>
                </div>
            </div>
        </div>
    </span>
</div>
`;

export const fontSize = () => `
<div style="font-size: 200%">
    <span class="menu-button">
        <button class="button" type="button" aria-expanded="true" aria-haspopup="true">
            <span class="button__cell">
                <span class="button__text">Button</span>
                <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                    <use href="#icon-chevron-down-12"></use>
                </svg>
            </span>
        </button>
        <div class="menu-button__menu menu-button__menu--set-position">
            <div class="menu-button__items" role="menu">
                <div class="menu-button__item" role="menuitemradio" tabindex="0" aria-checked="true">
                    <span>Item 10000</span>
                    <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                        <use href="#icon-tick-16"></use>
                    </svg>
                </div>
                <div class="menu-button__item" role="menuitemradio" aria-checked="false">
                    <span>Item 20000</span>
                    <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                        <use href="#icon-tick-16"></use>
                    </svg>
                </div>
                <div class="menu-button__item" role="menuitemradio" aria-checked="false">
                    <span>Item 30000</span>
                    <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                        <use href="#icon-tick-16"></use>
                    </svg>
                </div>
            </div>
        </div>
    </span>
</div>
`;

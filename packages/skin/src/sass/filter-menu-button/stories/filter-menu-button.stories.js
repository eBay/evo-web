export default { title: "Skin/Filter/Menu Button" };

export const collapsed = () => `
<span class="filter-menu-button">
    <button type="button" class="filter-menu-button__button" aria-expanded="false" aria-haspopup="menu">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const expanded = () => `
<span class="filter-menu-button">
    <button type="button" aria-haspopup="menu" class="filter-menu-button__button" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const pressed = () => `
<span class="filter-menu-button">
    <button type="button" aria-haspopup="menu" class="filter-menu-button__button filter-menu-button__button--selected" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
        <span class="clipped">Filter Applied</span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const disabled = () => `
<span class="filter-menu-button">
    <button aria-expanded="false" type="button" aria-haspopup="menu" class="filter-menu-button__button" disabled>
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
        </div>
    </div>
</span>
`;

export const overflow = () => `
<span class="filter-menu-button">
    <button type="button" aria-haspopup="menu" class="filter-menu-button__button" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" tabindex="0" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 4</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 5</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 6</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 7</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 8</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 9</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 10</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 11</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 12</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 13</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 14</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 15</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 16</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 17</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 18</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 19</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 20</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const textSpacing = () => `
<span class="filter-menu-button demo-a11y-text-spacing">
    <button type="button" aria-haspopup="menu" class="filter-menu-button__button" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" tabindex="0" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 4</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 5</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 6</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 7</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 8</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 9</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 10</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 11</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 12</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 13</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 14</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 15</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 16</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 17</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 18</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 19</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 20</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const truncated = () => `
<span class="filter-menu-button">
    <button aria-expanded="true" type="button" aria-haspopup="menu" class="filter-menu-button__button">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button with a lot of text that will truncate</span>
            <svg class="icon icon--12" height="12" width="12">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <div class="filter-menu-button__items" role="menu">
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 1</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 2</span>
            </div>
            <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                <span class="filter-menu-button__checkbox">
                    <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                        <use href="#icon-checkbox-unchecked-18"></use>
                    </svg>
                    <svg class="icon icon--18 icon--checked" height="18" width="18">
                        <use href="#icon-checkbox-checked-18"></use>
                    </svg>
                </span>
                <span class="filter-menu-button__text">Item 3</span>
            </div>
        </div>
        <button type="button" class="filter-menu-button__footer">Apply</button>
    </div>
</span>
`;

export const RTL = () => `
<div dir="rtl">
    <span class="filter-menu-button">
        <button type="button" aria-haspopup="menu" class="filter-menu-button__button" aria-expanded="true">
            <span class="filter-menu-button__button-cell">
                <span class="filter-menu-button__button-text">Filter Menu Button</span>
                <svg class="icon icon--12" height="12" width="12">
                    <use href="#icon-chevron-down-12"></use>
                </svg>
            </span>
        </button>
        <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
            <div class="filter-menu-button__items" role="menu">
                <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                    <span class="filter-menu-button__checkbox">
                        <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                            <use href="#icon-checkbox-unchecked-18"></use>
                        </svg>
                        <svg class="icon icon--18 icon--checked" height="18" width="18">
                            <use href="#icon-checkbox-checked-18"></use>
                        </svg>
                    </span>
                    <span class="filter-menu-button__text">Item 1</span>
                </div>
                <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                    <span class="filter-menu-button__checkbox">
                        <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                            <use href="#icon-checkbox-unchecked-18"></use>
                        </svg>
                        <svg class="icon icon--18 icon--checked" height="18" width="18">
                            <use href="#icon-checkbox-checked-18"></use>
                        </svg>
                    </span>
                    <span class="filter-menu-button__text">Item 2</span>
                </div>
                <div class="filter-menu-button__item" role="menuitemcheckbox" aria-checked="false">
                    <span class="filter-menu-button__checkbox">
                        <svg class="icon icon--18 icon--unchecked" height="18" width="18">
                            <use href="#icon-checkbox-unchecked-18"></use>
                        </svg>
                        <svg class="icon icon--18 icon--checked" height="18" width="18">
                            <use href="#icon-checkbox-checked-18"></use>
                        </svg>
                    </span>
                    <span class="filter-menu-button__text">Item 3</span>
                </div>
            </div>
            <button type="button" class="filter-menu-button__footer">Apply</button>
        </div>
    </span>
</div>
`;

export const formCheckbox = () => `
<span class="filter-menu-button">
    <button type="button" class="filter-menu-button__button" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <form>
            <div class="filter-menu-button__items">
                <label for="filter-menu-button-checkbox-1" class="filter-menu-button__item">
                    <span class="checkbox">
                        <input class="checkbox__control" type="checkbox" name="filter-menu-button-checkbox" value="item-1" id="filter-menu-button-checkbox-1" checked />
                        <span class="checkbox__icon" hidden>
                            <svg class="checkbox__unchecked" height="18" width="18">
                                <use href="#icon-checkbox-unchecked-18"></use>
                            </svg>
                            <svg class="checkbox__checked" height="18" width="18">
                                <use href="#icon-checkbox-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 1</span>
                </label>
                <label for="filter-menu-button-checkbox-2" class="filter-menu-button__item">
                    <span class="checkbox">
                        <input class="checkbox__control" type="checkbox" name="filter-menu-button-checkbox" value="item-2" id="filter-menu-button-checkbox-2" />
                        <span class="checkbox__icon" hidden>
                            <svg class="checkbox__unchecked" height="18" width="18">
                                <use href="#icon-checkbox-unchecked-18"></use>
                            </svg>
                            <svg class="checkbox__checked" height="18" width="18">
                                <use href="#icon-checkbox-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 2</span>
                </label>
                <label for="filter-menu-button-checkbox-3" class="filter-menu-button__item">
                    <span class="checkbox">
                        <input class="checkbox__control" type="checkbox" name="filter-menu-button-checkbox" value="item-3" id="filter-menu-button-checkbox-3" disabled />
                        <span class="checkbox__icon" hidden>
                            <svg class="checkbox__unchecked" height="18" width="18">
                                <use href="#icon-checkbox-unchecked-18"></use>
                            </svg>
                            <svg class="checkbox__checked" height="18" width="18">
                                <use href="#icon-checkbox-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 3</span>
                </label>
            </div>
            <button type="submit" class="filter-menu-button__footer">Apply</button>
        </form>
    </div>
</span>
`;

export const formRadio = () => `
<span class="filter-menu-button">
    <button type="button" class="filter-menu-button__button" aria-expanded="true">
        <span class="filter-menu-button__button-cell">
            <span class="filter-menu-button__button-text">Filter Menu Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <div class="filter-menu-button__menu filter-menu-button__menu--set-position">
        <form>
            <div class="filter-menu-button__items">
                <label for="filter-menu-button-radio-1" class="filter-menu-button__item">
                    <span class="radio">
                        <input class="radio__control" type="radio" name="filter-menu-button-radio" value="item-1" id="filter-menu-button-radio-1" checked />
                        <span class="radio__icon" hidden>
                            <svg class="radio__unchecked" height="18" width="18">
                                <use href="#icon-radio-unchecked-18"></use>
                            </svg>
                            <svg class="radio__checked" height="18" width="18">
                                <use href="#icon-radio-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 1</span>
                </label>
                <label for="filter-menu-button-radio-2" class="filter-menu-button__item">
                    <span class="radio">
                        <input class="radio__control" type="radio" name="filter-menu-button-radio" value="item-2" id="filter-menu-button-radio-2" />
                        <span class="radio__icon" hidden>
                            <svg class="radio__unchecked" height="18" width="18">
                                <use href="#icon-radio-unchecked-18"></use>
                            </svg>
                            <svg class="radio__checked" height="18" width="18">
                                <use href="#icon-radio-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 2</span>
                </label>
                <label for="filter-menu-button-radio-3" class="filter-menu-button__item">
                    <span class="radio">
                        <input class="radio__control" type="radio" name="filter-menu-button-radio" value="item-3" id="filter-menu-button-radio-3" disabled />
                        <span class="radio__icon" hidden>
                            <svg class="radio__unchecked" height="18" width="18">
                                <use href="#icon-radio-unchecked-18"></use>
                            </svg>
                            <svg class="radio__checked" height="18" width="18">
                                <use href="#icon-radio-checked-18"></use>
                            </svg>
                        </span>
                    </span>
                    <span class="filter-menu-button__text">Item 3</span>
                </label>
            </div>
            <button type="submit" class="filter-menu-button__footer">Apply</button>
        </form>
    </div>
</span>
`;

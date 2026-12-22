export default { title: "Skin/Menu" };

export const stateless = () => `
<span class="menu">
    <div class="menu__items" role="menu">
        <div class="menu__item" role="menuitem" tabindex="0"><span>Item 1</span></div>
        <div class="menu__item" role="menuitem"><span>Item 2</span></div>
        <div class="menu__item" role="menuitem"><span>Item 3</span></div>
    </div>
</span>
`;

export const badged = () => `
<span class="menu">
    <div class="menu__items" role="menu">
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 1<span class="badge" role="img" aria-label="1 notification">1</span></span></div>
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 2<span class="badge" role="img" aria-label="10 notifications">10</span></span></div>
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 3<span class="badge" role="img" aria-label="99+ notifications">99+</span></span></div>
    </div>
</span>
`;

export const separator = () => `
<span class="menu">
    <div class="menu__items" role="menu">
        <div class="menu__item" role="menuitem" tabindex="0"><span>Item 1</span></div>
        <hr class="menu__separator" role="separator" />
        <div class="menu__item" role="menuitem"><span>Item 2</span></div>
        <div class="menu__item" role="menuitem"><span>Item 3</span></div>
    </div>
</span>
`;

export const textSpacing = () => `
<span class="menu demo-a11y-text-spacing">
    <div class="menu__items" role="menu">
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 1<span class="badge" role="img" aria-label="1 notification">1</span></span></div>
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 2<span class="badge" role="img" aria-label="10 notifications">10</span></span></div>
        <div class="menu__item menu__item--badged" role="menuitem"><span>Button 3<span class="badge" role="img" aria-label="99+ notifications">99+</span></span></div>
    </div>
</span>
`;

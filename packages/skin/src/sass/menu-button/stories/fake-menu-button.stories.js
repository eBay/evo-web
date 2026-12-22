export default { title: "Skin/Menu Button/Fake Menu Button" };

export const links = () => `
<span class="fake-menu-button">
    <button class="button" aria-expanded="true" aria-haspopup="true" type="button">
        <span class="button__cell">
            <span class="button__text">Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <ul class="fake-menu-button__menu fake-menu-button__menu--set-position">
        <li>
            <a class="fake-menu-button__item" href="http://www.ebay.com" aria-current="page">
                <span>Link 1</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 2</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 3</span>
            </a>
        </li>
    </ul>
</span>
`;

export const linksSelected = () => `
<span class="fake-menu-button">
    <button class="button" aria-expanded="true" aria-haspopup="true" type="button">
        <span class="button__cell">
            <span class="button__text">Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <ul class="fake-menu-button__menu fake-menu-button__menu--set-position">
        <li>
        <a aria-current="page" class="fake-menu-button__item" href="http://www.ebay.com">
            <span>Link 1</span>
            <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                <use href="#icon-tick-16"></use>
            </svg>
        </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 2</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 3</span>
            </a>
        </li>
    </ul>
</span>
`;

export const linksDisabled = () => `
<span class="fake-menu-button">
    <button class="button" aria-expanded="true" aria-haspopup="true" type="button">
        <span class="button__cell">
            <span class="button__text">Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <ul class="fake-menu-button__menu fake-menu-button__menu--set-position">
        <li>
        <a aria-current="page" class="fake-menu-button__item">
            <span>Link 1</span>
            <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                <use href="#icon-tick-16"></use>
            </svg>
        </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 2</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 3</span>
            </a>
        </li>
    </ul>
</span>
`;

export const linksFixedWidth = () => `
<span class="fake-menu-button">
    <button class="button" aria-expanded="true" aria-haspopup="true" type="button">
        <span class="button__cell">
            <span class="button__text">Button</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>
    <ul class="fake-menu-button__menu fake-menu-button__menu--set-position">
        <li>
            <a class="fake-menu-button__item" href="http://www.ebay.com" aria-current="page">
                <span>Link 10000</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 20000</span>
            </a>
        </li>
        <li>
            <a href="http://www.ebay.com" class="fake-menu-button__item">
                <span>Link 30000</span>
            </a>
        </li>
    </ul>
</span>
`;

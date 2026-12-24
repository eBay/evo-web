import{t as e}from"./rolldown-runtime-Dh6celcD.js";var t,n,r,i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t={title:`Skin/Menu Button/Dropdown`},n=e=>`
    <div class="menu-button__dropdown" id="${e}">
        <div class="navigation-menu">
            <ul class="navigation-menu__items">
                <li><a href="https://www.ebay.com" class="navigation-menu__item">Purchases</a></li>
                <li><a href="https://www.ebay.com" class="navigation-menu__item">Watchlist</a></li>
                <li><a href="https://www.ebay.com" class="navigation-menu__item">Saved searches</a></li>
            </ul>
        </div>
    </div>`,r=(e,t,n=``)=>`
    <button class="button" type="button" id="${e}-trigger" aria-expanded="${t}" aria-controls="${e}"${n}>
        <span class="button__cell">
            <span class="button__text">My eBay</span>
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </button>`,i=()=>`
<span class="menu-button">${r(`menu-button-collapsed`,`false`)}${n(`menu-button-collapsed`)}
</span>
`,a=()=>`
<span class="menu-button">${r(`menu-button-expanded`,`true`)}${n(`menu-button-expanded`)}
</span>
`,o=()=>`
<span class="menu-button">${r(`menu-button-disabled`,`false`,` disabled`)}${n(`menu-button-disabled`)}
</span>
`,s=(e,t)=>`
<span class="menu-button">
    <button class="icon-button" type="button" id="${e}-trigger" aria-label="My eBay" aria-expanded="${t}" aria-controls="${e}">
        <svg class="icon icon--24" aria-hidden="true" width="24" height="24">
            <use href="#icon-profile-24"></use>
        </svg>
    </button>${n(e)}
</span>
`,c=()=>s(`menu-button-icon`,!0),l=()=>s(`menu-button-icon-collapsed`,!1),u=(e,t)=>`
<div style="display: flex; justify-content: flex-end;">
    <span class="menu-button">${r(e,t)}
        <div class="menu-button__dropdown menu-button__dropdown--reverse" id="${e}">
            <div class="navigation-menu">
                <ul class="navigation-menu__items">
                    <li><a href="https://www.ebay.com" class="navigation-menu__item">Purchases</a></li>
                    <li><a href="https://www.ebay.com" class="navigation-menu__item">Watchlist</a></li>
                    <li><a href="https://www.ebay.com" class="navigation-menu__item">Saved searches</a></li>
                </ul>
            </div>
        </div>
    </span>
</div>
`,d=()=>u(`menu-button-reverse`,`true`),f=()=>u(`menu-button-reverse-collapsed`,`false`),p=[`collapsed`,`expanded`,`disabled`,`iconButtonTrigger`,`iconButtonTriggerCollapsed`,`reverse`,`reverseCollapsed`]})))()}m();export{p as __namedExportsOrder,i as collapsed,t as default,o as disabled,a as expanded,c as iconButtonTrigger,l as iconButtonTriggerCollapsed,d as reverse,f as reverseCollapsed};
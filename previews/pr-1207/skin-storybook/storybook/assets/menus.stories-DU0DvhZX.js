import{t as e}from"./rolldown-runtime-Dh6celcD.js";var t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t={title:`Skin/Menu Button/Menus`},n=`
            <svg class="icon icon--12" height="12" width="12" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>`,r=`
                <svg class="icon icon--16 action-menu__icon" height="16" width="16" aria-hidden="true">
                    <use href="#icon-tick-16"></use>
                </svg>`,i=(e,t,r,i=!0)=>`
    <button class="button" type="button" id="${e}-trigger" aria-expanded="${i}"${r?` aria-haspopup="menu"`:``} aria-controls="${e}-content">
        <span class="button__cell">
            <span class="button__text">${t}</span>${n}
        </span>
    </button>`,a=(e,t=``,n=!1)=>`
            <div class="action-menu__item" role="menuitem" tabindex="${n?0:-1}"${t}>
                <span>${e}</span>
            </div>`,o=(e,t,n,i=``)=>`
            <div class="action-menu__item" role="${e}" aria-checked="${n}" tabindex="-1"${i}>
                <span>${t}</span>${r}
            </div>`,s=(e,t,n,r=``,i=!1)=>{let a=e===`menuitemradio`?`radio`:`checkbox`;return`
                <div class="filter-menu__item" role="${e}" aria-checked="${n}" tabindex="${i?0:-1}"${r}>
                    <span class="filter-menu__${a}">
                        <svg class="icon icon--18 icon--unchecked" height="18" width="18" aria-hidden="true">
                            <use href="#icon-${a}-unchecked-18"></use>
                        </svg>
                        <svg class="icon icon--18 icon--checked" height="18" width="18" aria-hidden="true">
                            <use href="#icon-${a}-checked-18"></use>
                        </svg>
                    </span>
                    <span class="filter-menu__text">${t}</span>
                </div>`},c=(e,t,n,r=!0)=>`
    <button class="filter-chip${n?` filter-chip--selected`:``}" type="button" id="${e}-trigger" aria-expanded="${r}" aria-haspopup="menu" aria-controls="${e}-content">
        <span class="filter-chip__text">${t}</span>
        <svg class="icon icon--12 filter-chip__trailing" width="13" height="12" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>${n?`
        <span class="clipped">Filter Applied</span>`:``}
    </button>`,l=(e,t)=>`
<span class="menu-button">${i(e,`Actions`,!0,t)}
    <div class="menu-button__dropdown">
        <div class="action-menu" role="menu" id="${e}-content" aria-labelledby="${e}-trigger">${a(`Edit`,` aria-disabled="true"`)}${a(`Duplicate`,``,!0)}${a(`Share`)}
            <hr class="action-menu__separator" role="separator" />${o(`menuitemcheckbox`,`Show sold items`,`true`)}${o(`menuitemcheckbox`,`Show ended items`,`false`)}
            <hr class="action-menu__separator" role="separator" />${o(`menuitemradio`,`Best match`,`true`,` data-makeup-group="sort"`)}${o(`menuitemradio`,`Newly listed`,`false`,` data-makeup-group="sort"`)}
        </div>
    </div>
</span>
`,u=()=>l(`menu-button-action`,!0),d=()=>l(`menu-button-action-collapsed`,!1),f=()=>`
<span class="menu-button">
    <button class="icon-button" type="button" id="menu-button-action-icon-trigger" aria-label="More actions" aria-expanded="true" aria-haspopup="menu" aria-controls="menu-button-action-icon-content">
        <svg class="icon icon--24" aria-hidden="true" width="24" height="24">
            <use href="#icon-overflow-vertical-24"></use>
        </svg>
    </button>
    <div class="menu-button__dropdown">
        <div class="action-menu" role="menu" id="menu-button-action-icon-content" aria-labelledby="menu-button-action-icon-trigger">${a(`Edit`,``,!0)}${a(`Duplicate`)}${a(`Share`)}
        </div>
    </div>
</span>
`,p=()=>`
<span class="menu-button">${c(`menu-button-filter-single`,`Condition`,!0)}
    <div class="menu-button__dropdown">
        <span class="filter-menu">
            <div class="filter-menu__items" role="menu" id="menu-button-filter-single-content" aria-labelledby="menu-button-filter-single-trigger">${s(`menuitemradio`,`Any condition`,`false`,` aria-disabled="true" data-makeup-group="condition"`)}${s(`menuitemradio`,`New`,`true`,` data-makeup-group="condition"`,!0)}${s(`menuitemradio`,`Used`,`false`,` data-makeup-group="condition"`)}
            </div>
        </span>
    </div>
</span>
`,m=(e,t)=>`
<span class="menu-button">${c(e,`Color`,!0,t)}
    <div class="menu-button__dropdown">
        <span class="filter-menu">
            <div class="filter-menu__items" role="menu" id="${e}-content" aria-labelledby="${e}-trigger">${s(`menuitemcheckbox`,`Black`,`false`,` aria-disabled="true"`)}${s(`menuitemcheckbox`,`Blue`,`true`,``,!0)}${s(`menuitemcheckbox`,`Red with a long label that wraps to another line`,`true`)}
            </div>
            <button type="button" class="filter-menu__footer">Apply</button>
        </span>
    </div>
</span>
`,h=()=>m(`menu-button-filter-multi`,!0),g=()=>m(`menu-button-filter-multi-collapsed`,!1),_=()=>`
<span class="menu-button">${c(`menu-button-filter-none`,`Brand`,!1)}
    <div class="menu-button__dropdown">
        <span class="filter-menu">
            <div class="filter-menu__items" role="menu" id="menu-button-filter-none-content" aria-labelledby="menu-button-filter-none-trigger">${s(`menuitemcheckbox`,`Apple`,`false`,``,!0)}${s(`menuitemcheckbox`,`Samsung`,`false`)}${s(`menuitemcheckbox`,`Google`,`false`)}
            </div>
        </span>
    </div>
</span>
`,v=(e,t)=>`
<span class="menu-button">${i(e,`My eBay`,!1,t)}
    <div class="menu-button__dropdown">
        <div class="navigation-menu">
            <ul class="navigation-menu__items" id="${e}-content">
                <li><a class="navigation-menu__item" aria-disabled="true">Summary</a></li>
                <li>
                    <a href="https://www.ebay.com" class="navigation-menu__item" aria-current="page">
                        <span>Purchases</span>
                        <svg class="icon icon--16" height="16" width="16" aria-hidden="true">
                            <use href="#icon-tick-16"></use>
                        </svg>
                    </a>
                </li>
                <li><a href="https://www.ebay.com" class="navigation-menu__item">Watchlist</a></li>
                <li><button type="button" class="navigation-menu__item"><span>Sign out</span></button></li>
            </ul>
        </div>
    </div>
</span>
`,y=()=>v(`menu-button-nav`,!0),b=()=>v(`menu-button-nav-collapsed`,!1),x=[`actionMenu`,`actionMenuCollapsed`,`actionMenuIconButton`,`filterMenuSingle`,`filterMenuMultiple`,`filterMenuMultipleCollapsed`,`filterMenuUnselected`,`navigationMenu`,`navigationMenuCollapsed`]})))()}S();export{x as __namedExportsOrder,u as actionMenu,d as actionMenuCollapsed,f as actionMenuIconButton,t as default,h as filterMenuMultiple,g as filterMenuMultipleCollapsed,p as filterMenuSingle,_ as filterMenuUnselected,y as navigationMenu,b as navigationMenuCollapsed};
import{t as e}from"./rolldown-runtime-Dh6celcD.js";var t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t={title:`Skin/Floating Label`},n=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstName">First Name</label>
    <span class="textbox">
        <input placeholder=" " class="textbox__control" id="firstName" type="text" />
    </span>
</span>
`,r=()=>`
<div dir="rtl">
    <span class="floating-label">
        <label class="floating-label__label" for="firstNameRtl">First Name</label>
        <span class="textbox">
            <input placeholder=" " class="textbox__control" id="firstNameRtl" type="text" />
        </span>
    </span>
</div>
`,i=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="lastName">Last Name</label>
    <span class="textbox">
        <input placeholder=" " class="textbox__control" id="lastName" type="text" value="Smith" />
    </span>
</span>
`,a=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="dob">Date Of Birth</label>
    <span class="textbox">
        <input class="textbox__control" id="dob" type="text" placeholder="MM/DD/YYYY" />
    </span>
</span>
`,o=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstName02">First Name</label>
    <span class="textbox textbox--disabled">
        <input placeholder=" " class="textbox__control" id="firstName02" type="text" disabled />
    </span>
</span>
`,s=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstName03">First Name</label>
    <span class="textbox textbox--invalid">
        <input placeholder=" " class="textbox__control" id="firstName03" type="text" aria-invalid="true" />
    </span>
</span>
`,c=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstName04">First Name</label>
    <span class="textbox textbox--invalid">
        <input placeholder=" " class="textbox__control" id="firstName04" type="text" aria-invalid="true" value="value" />
    </span>
</span>
`,l=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstName05">First Name</label>
    <span class="textbox textbox--invalid">
        <input class="textbox__control" id="firstName05" type="text" aria-invalid="true" placeholder="placeholder" />
    </span>
</span>
`,u=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstNameLongText">Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch</label>
    <span class="textbox">
        <input placeholder=" " class="textbox__control" id="firstNameLongText" type="text" />
    </span>
</span>
`,d=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="firstNameLongTextInline">Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch</label>
    <span class="textbox">
        <input placeholder=" " class="textbox__control" id="firstNameLongTextInline" type="text" />
    </span>
</span>
`,f=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="floating-select-0-1">Select Option</label>
    <span class="select">
        <select id="floating-select-0-1" name="options">
            <option value="">Choose an option</option>
            <option value="item1">Pick Option 1 (default)</option>
            <option value="item2">Pick Option 2</option>
            <option value="item3">Pick Option 3</option>
        </select>
        <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
    </span>
</span>
`,p=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="floating-select-1-1">Select Option long text</label>
    <span class="select">
        <select id="floating-select-1-1" name="options">
            <option value=""></option>
            <option value="item1">Pick Option 1 (default)</option>
            <option value="item2">Pick Option 2</option>
            <option value="item3">Pick Option 3</option>
        </select>
        <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
    </span>
</span>
`,m=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="floating-select-2-1">Select Option long text with ellipsis</label>
    <span class="select">
        <select id="floating-select-2-1" name="options">
            <option value=""></option>
            <option value="item1">Pick Option 1 (default)</option>
            <option value="item2">Pick Option 2</option>
            <option value="item3">Pick Option 3</option>
        </select>
        <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
    </span>
</span>
<span class="floating-label">
    <label class="floating-label__label" for="floating-select-2-2">Select Option long text</label>
    <span class="select">
        <select id="floating-select-2-2" name="options">
            <option value=""></option>
            <option value="item1">Pick Option 1 (default)</option>
            <option value="item2">Pick Option 2</option>
            <option value="item3">Pick Option 3</option>
        </select>
        <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
    </span>
</span>

`,h=()=>`
<div dir="rtl">
    <span class="floating-label">
        <label class="floating-label__label" for="floating-select-4-1">Select Option long text</label>
        <span class="select">
            <select id="floating-select-4-1" name="options">
                <option value=""></option>
                <option value="item1">Pick Option 1 (default)</option>
                <option value="item2">Pick Option 2</option>
                <option value="item3">Pick Option 3</option>
            </select>
            <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
                <use href="#icon-chevron-down-12"></use>
            </svg>
        </span>
    </span>
</div>
`,g=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="floating-label-textarea-input">Enter list of users</label>
    <span class="textbox">
        <textarea placeholder=" " class="textbox__control" id="floating-label-textarea-input"></textarea>
    </span>
</span>
`,_=()=>`
<div class="field">
    <div class="floating-label">
        <label class="floating-label__label" for="floating-label-block">A long label that stays within its control</label>
        <span class="textbox">
            <input placeholder=" " class="textbox__control" id="floating-label-block" type="text" />
        </span>
    </div>
</div>
<div class="field">
    <div class="floating-label">
        <label class="floating-label__label" for="floating-label-block-fluid">Fluid control</label>
        <div class="textbox textbox--fluid">
            <input placeholder=" " class="textbox__control" id="floating-label-block-fluid" type="text" />
        </div>
    </div>
</div>
`,v=()=>`
<span class="floating-label demo-a11y-text-spacing">
    <label class="floating-label__label" for="firstNameTextSpacing">First Name</label>
    <span class="textbox">
        <input placeholder=" " class="textbox__control" id="firstNameTextSpacing" type="text" />
    </span>
</span>
`,y=()=>`
<span class="phone-input">
    <span class="listbox-button listbox-button--form">
    <button class="button button--form button--split-start" aria-expanded="false" aria-haspopup="listbox" type="button"
        data-listbox-button-prefix="Country: " aria-label="Country: United States of America (+1)">
        <span class="button__cell">
        <span class="button__text">
            <span class="fflag fflag--us" data-country-code="1"></span>
        </span>
        <svg class="icon icon--12" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
        </span>
    </button>
    <div class="listbox-button__listbox listbox-button__listbox--set-position">
        <div class="listbox-button__options" role="listbox" aria-label="Country">
        <div class="listbox-button__option" role="option">
            <span class="listbox-button__value">
            <span class="fflag fflag--al" data-country-code="355"></span>
            <span>Albania</span>
            <span>(+355)</span>
            </span>
            <svg class="icon icon--16" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-tick-16"></use>
            </svg>
        </div>
        <div class="listbox-button__option" role="option">
            <span class="listbox-button__value">
            <span class="fflag fflag--in" data-country-code="91"></span>
            <span>India</span>
            <span>(+91)</span>
            </span>
            <svg class="icon icon--16" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-tick-16"></use>
            </svg>
        </div>
        <div class="listbox-button__option" role="option">
            <span class="listbox-button__value">
            <span class="fflag fflag--sh" data-country-code="290"></span>
            <span>Saint Helena, Ascension and Tristan da Cunha</span>
            <span>(+290)</span>
            </span>
            <svg class="icon icon--16" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-tick-16"></use>
            </svg>
        </div>
        <div class="listbox-button__option" role="option">
            <span class="listbox-button__value">
            <span class="fflag fflag--gb" data-country-code="44"></span>
            <span>United Kingdom</span>
            <span>(+44)</span>
            </span>
            <svg class="icon icon--16" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-tick-16"></use>
            </svg>
        </div>
        <div class="listbox-button__option" role="option" aria-selected="true">
            <span class="listbox-button__value">
            <span class="fflag fflag--us" data-country-code="1"></span>
            <span>United States of America</span>
            <span>(+1)</span>
            </span>
            <svg class="icon icon--16" focusable="false" height="10" width="14" aria-hidden="true">
            <use href="#icon-tick-16"></use>
            </svg>
        </div>
        </div>
    </div>
    </span>
    <span class="field floating-label">
    <label class="floating-label__label" for="floating-phone-input-0"><span class="clipped">Area code + </span>Phone
        Number</label>
        <span class="textbox">
        <span id="floating-phone-prefix-0">+1</span>
        <input class="textbox__control" type="tel" id="floating-phone-input-0"
            autocomplete="tel-national" aria-describedby="floating-phone-prefix-0"/>
        </span>
    </span>
</span>
`,b=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="dob-1">Date Of Birth</label>
    <span class="textbox textbox--large">
        <input placeholder=" " class="textbox__control" id="dob-1" type="text">
    </span>
</span>
`,x=()=>`
<form action="index.html">
    <span class="floating-label">
        <label class="floating-label__label" for="floating-label-combobox-input">
            Enter list of users
        </label>
        <span class="combobox">
            <span class="combobox__control">
                <input placeholder=" "
                    name="combobox-default"
                    role="combobox"
                    aria-expanded="false"
                    type="text"
                    aria-haspopup="listbox"
                    aria-owns="floating-label-combobox-listbox" aria-controls="floating-label-combobox-listbox"
                    id="floating-label-combobox-input"
                >
                <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
                    <use href="#icon-chevron-down-12"></use>
                </svg>
            </span>
            <div class="combobox__listbox">
                <div id="floating-label-combobox-listbox" class="combobox__options" role="listbox" aria-label="Enter list of users">
                    <div class="combobox__option" role="option">
                        <span>Option 1</span>
                    </div>
                    <div class="combobox__option" role="option">
                        <span>Option 2</span>
                    </div>
                    <div class="combobox__option" role="option">
                        <span>Option 3</span>
                    </div>
                </div>
            </div>
        </span>
    </span>
</form>
`,S=()=>`
<span class="floating-label">
    <label class="floating-label__label" for="floating-select-5-1">
        Select Option
    </label>
    <span class="select select--large">
        <select id="floating-select-5-1" name="options">
            <option value="">Choose an option</option>
            <option value="item1">Pick Option 1 (default)</option>
            <option value="item2">Pick Option 2</option>
            <option value="item3">Pick Option 3</option>
        </select>
        <svg class="icon icon--12" height="8" width="8" aria-hidden="true">
            <use href="#icon-chevron-down-12"></use>
        </svg>
    </span>
</span>
`,C=[`base`,`RTL`,`value`,`placeholder`,`disabledTextbox`,`invalidTextbox`,`invalidTextboxWithValue`,`invalidTextboxWithPlaceholder`,`longText`,`longTextInline`,`select`,`selectInline`,`selectInlineDoubled`,`RTLSelectInline`,`TextArea`,`block`,`textSpacing`,`phoneInput`,`large`,`combobox`,`selectLarge`]})))()}w();export{r as RTL,h as RTLSelectInline,g as TextArea,C as __namedExportsOrder,n as base,_ as block,x as combobox,t as default,o as disabledTextbox,s as invalidTextbox,l as invalidTextboxWithPlaceholder,c as invalidTextboxWithValue,b as large,u as longText,d as longTextInline,y as phoneInput,a as placeholder,f as select,p as selectInline,m as selectInlineDoubled,S as selectLarge,v as textSpacing,i as value};
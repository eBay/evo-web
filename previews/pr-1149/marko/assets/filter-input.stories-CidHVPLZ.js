import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./utils-lkvhDUm_.js";import{A as n,D as r,M as ee,O as i,Q as te,at as a,c as ne,et as re,i as o,it as s,k as c,n as l,t as u,ut as ie}from"./dom-DnJiR-I2.js";import{s as ae}from"./evo-icon-BOnasv-e.js";import{i as oe,n as se,t as ce}from"./evo-icon-button-CUtt5k6a.js";import{a as le,n as ue,r as de,t as fe}from"./evo-input-BLMEyKcu.js";import{t as pe}from"./textbox-B7fUke5D.js";import{a as me,c as he,i as ge,l as _e,n as ve,o as ye,r as be,s as xe,t as Se,u as Ce}from"./evo-icon-clear-16-CjVFxKM7.js";var d;function f(){return(f=e((()=>{d=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-filter-input
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.1.0
    </span>
</h1>

A filter-input is a textbox which is used specifically to filter out content.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/?path=/story/form-input-evo-filter-input)
- [Storybook Docs](https://ebay.github.io/evo-web/?path=/docs/form-input-evo-filter-input)
- [Code Examples](https://github.com/eBay/evo-web/tree/master/packages/ebayui-core/src/components/evo-filter-input/examples)
`})))()}function p(){return(p=e((()=>{})))()}function m(){return(m=e((()=>{ae(),pe(),p()})))()}function h(e){ue(e.b)}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,we,F,I,L,R,z,B;function V(){return(V=e((()=>{o(),Ce(),me(),oe(),le(),m(),g=(e=>`<span>${e}</span>`)(de),_=(e=>` D/${e}&l`)(`b%c`),v=e=>{ve(e.a),Se(e.a,{})},y=n(`F1`,be,(e=>`/${e}&`)(ge),v),b=e=>{xe(e.a),ye(e.a,{})},x=n(`F2`,he,(e=>`/${e}&`)(_e),b),S=s(1,e=>ce(e.a,{a11yText:e._._.h,class:`filter-input__clear-btn`,size:`small`,transparent:!0,onClick:z(e),content:y(e)})),C=i(14,S,e=>e._._,`F3`),w=e=>{C(e),T(e)},T=i(15,S,e=>e._._,`F4`),E=te(0,(e=>`<!>${e}<!>`)(se),(e=>`b/${e}&b`)(`b%c`),w),D=i(15,e=>E(e,+!e._.h),0,`F5`),O=n(`F6`,`<!><!><!>`,`b%`,D),ee(O),k=s(13,e=>fe(e.b,{...e.l,fluid:!0,type:`search`,"aria-controls":e.i,placeholder:e.m,prefixIcon:l({content:x(e)}),postfixIcon:l({content:O(e)})}),2),A=c(12,k),j=(e,t)=>A(e,t===void 0?`Filter`:t),M=s(10,e=>ne(e.a,[`filter-input`,e.j&&`filter-input--${e.j}`,e.f])),N=c(5,M),P=c(9,M),we=c(8,k),F=c(11,k),I=(e,t)=>{F(e,(({a11yClearButtonText:e,a11yControlsId:t,class:n,placeholder:r,size:ee,...i})=>i)(t)),L(e,t.valueChange),N(e,t.class),j(e,t.placeholder),R(e,t.a11yClearButtonText),we(e,t.a11yControlsId),P(e,t.size)},L=c(4,r(C)),R=c(7,r(D,T)),z=e=>function(){(e._._.e||null)?.(``)},a.F0=z,B=u(`F`,g,_,h,I)})))()}function Te(e){h(e.a)}var H,U,W,G;function K(){return(K=e((()=>{V(),o(),H=g,U=(e=>`/${e}&`)(_),W=(e,t)=>I(e.a,{...t,"aria-label":`Filter input`,placeholder:`Filter`,a11yControlsId:`filter-input-default`,a11yClearButtonText:`Clear filter input`}),G=u(`rtEOYbl`,H,U,Te,W)})))()}var q;function Ee(){return(Ee=e((()=>{q=`<evo-filter-input
  ...input
  aria-label="Filter input"
  placeholder="Filter"
  a11yControlsId="filter-input-default"
  a11yClearButtonText="Clear filter input"
/>
`})))()}function De(e){h(e.a)}var Oe,ke,J,Y,Ae,X,je;function Me(){return(Me=e((()=>{V(),o(),Oe=(e=>`<div>${e}<div id=filter-input-controls>Current value: "<!>"</div></div>`)(g),ke=(e=>`D/${e}&Db%m`)(_),J=s(6,e=>I(e.a,{...e.d,value:e.f,valueChange:X(e),placeholder:`Filter`,a11yControlsId:`filter-input-controls`,"aria-label":`Filter input`,a11yClearButtonText:`Clear filter input`})),Y=re(5,e=>{ie(e.b,e.f),J(e)}),Ae=c(3,e=>{Y(e,e.d.value),J(e)}),X=e=>t=>Y(e,t),a.iwwvGce=X,je=u(`ON0FUI4`,Oe,ke,De,Ae)})))()}var Ne;function Pe(){return(Pe=e((()=>{Ne=`export interface Input {
  value: string;
}

<let/value=input.value>
<div>
  <evo-filter-input
    ...input
    value:=value
    placeholder="Filter"
    a11yControlsId="filter-input-controls"
    aria-label="Filter input"
    a11yClearButtonText="Clear filter input"
  />
  <div id="filter-input-controls">Current value: "\${value}"</div>
</div>
`})))()}var Fe,Z,Q,Ie;function $(){return($=e((()=>{f(),V(),K(),Ee(),Me(),Pe(),Fe={title:`form input/evo-filter-input`,component:B,parameters:{docs:{description:{component:d}}},argTypes:{size:{type:`string`,options:[`regular (default)`,`small`,`large`],control:`inline-radio`,description:`Size variants. Controls the height of the component.`},a11yClearButtonText:{type:`string`,control:`text`,description:`Localized, text for the clear button. If not provided, then no clear button is rendered`},a11yControlsId:{type:{name:`string`,required:!0},control:`text`,description:`Required. This is the id of the element that this input controls, such as the list of filtered items.`},placeholder:{type:{name:`string`,required:!0},control:`text`,table:{defaultValue:{summary:`Filter`}},description:`Required. Text to show when input is empty. This is not a label`},"<evo-input> attributes":{description:"All attributes and event handlers from [the `<evo-input>` tag](?path=/docs/form-input-evo-input--docs) will be passed through"}}},Z=t(G,q,{a11yClearButton:`Clear filter input`,"aria-label":`Filter input`}),Q=t(je,Ne,{a11yClearButton:`Clear filter input`,"aria-label":`Filter input`,a11yControlsId:`filter-input-controls`}),Ie=[`Default`,`Controls`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode, {
  a11yClearButton: "Clear filter input",
  "aria-label": "Filter input"
})`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ControlsTemplate, ControlsTemplateCode, {
  a11yClearButton: "Clear filter input",
  "aria-label": "Filter input",
  a11yControlsId: "filter-input-controls"
})`,...Q.parameters?.docs?.source}}}})))()}$();export{Q as Controls,Z as Default,Ie as __namedExportsOrder,Fe as default};
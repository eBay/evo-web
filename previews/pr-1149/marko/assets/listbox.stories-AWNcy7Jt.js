import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{A as n,U as ee,V as r,at as te,ct as ne,i,it as a,k as o,m as re,n as s,p as ie,r as c,t as l,tt as ae,ut as oe}from"./dom-x9nW9diy.js";import{a as se,i as u,n as d,o as f,r as p,t as m}from"./evo-listbox-Dd1qbJ9O.js";var ce;function h(){return(h=e((()=>{ce=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-listbox
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.1.0
    </span>
</h1>

Used to generate a menu portion of listbox. For use with a button which hides and shows the menu use \`evo-listbox-button\` instead.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/building-blocks-evo-listbox)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/building-blocks-evo-listbox)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-listbox/examples)
`})))()}function le(e){d(e.a)}var g,_,v,y,b,x,S;function C(){return(C=e((()=>{f(),i(),g=p,_=(e=>`/${e}&`)(u),v=n(`JDghpJ0`,`Option 3`),y=n(`gjCMTmO`,`Option 2`),b=n(`WVEaCrO`,`Option 1`),x=(e,t)=>m(e.a,{a11ySelectedText:`selected`,...t,option:c(c(s({value:`1`,content:b(e)}),{value:`2`,content:y(e)}),{value:`3`,content:v(e)})}),S=l(`QqAx3bn`,g,_,le,x)})))()}var w;function T(){return(T=e((()=>{w=`<evo-listbox a11ySelectedText="selected" ...input>
  <@option value="1">Option 1</@option>
  <@option value="2">Option 2</@option>
  <@option value="3">Option 3</@option>
</evo-listbox>
`})))()}function ue(e){d(e.a),V(e,W(e)),H(e,[[`A`,`B`,`C`]])}var E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,de,V,H,U,W,G;function K(){return(K=e((()=>{f(),i(),E=(e=>`${e}<!><!>`)(p),D=(e=>`/${e}&%c`)(u),O=n(`HvpuCL3`,`Option C`),k=n(`OEnjLcf`,`Option B`),A=n(`vdRDAHi`,`Option A`),j=a(4,e=>ie(e,`a`,e._.h,e._.j,e.d),2),M=r(1,j,11),N=ne(`js2qByz`,e=>re(e,`a`)),P=e=>{M._(e),F._(e),N(e)},F=r(1,j,12),I=o(3,e=>{oe(e.b,e.d),j(e)}),L=a(10,e=>m(e.a,{...e.d,selected:e.h,selectedChange:e.j,option:c(c(s({value:`A`,content:A(e)}),{value:`B`,content:k(e)}),{value:`C`,content:O(e)})}),2),R=ae(7,e=>{L(e),M(e)}),z=a(6,e=>R(e,e.e??`A`,e.f)),B=o(4,z),de=o(5,z),V=o(9,L),H=ee(1,`<label><input type=radio> </label>`,`D b `,P,I),U=o(3,e=>{B(e,e.d.selected),de(e,e.d.selectedChange),L(e)}),W=e=>t=>R(e,t),te.IhvPMbI=W,G=l(`$UdHoLL`,E,D,ue,U)})))()}var q;function J(){return(J=e((()=>{q=`import { type Input as ListboxInput } from "<evo-listbox>";
export interface Input extends ListboxInput<string> {}

<let/selected=input.selected ?? "A" valueChange=input.selectedChange>

<evo-listbox ...input selected:=selected>
  <@option value="A">Option A</@option>
  <@option value="B">Option B</@option>
  <@option value="C">Option C</@option>
</evo-listbox>

<for|value| of=["A", "B", "C"]>
  <label>
    <input type="radio" value=value checkedValue:=selected>
    \${value}
  </label>
</for>
`})))()}function fe(e){d(e.a)}var pe,me,he,ge,_e,ve,ye,be,xe,Se;function Ce(){return(Ce=e((()=>{f(),i(),pe=p,me=(e=>`/${e}&`)(u),he=n(`NXy4IN4`,`Option 3 extra info`),ge=n(`toT3reT`,`Option 3`),_e=n(`KsCT9bf`,`Option 2 extra info`),ve=n(`gn41rJp`,`Option 2`),ye=n(`Pu3dbms`,`Option 1 extra info`),be=n(`C3Z4QFo`,`Option 1`),xe=(e,t)=>m(e.a,{a11ySelectedText:`selected`,...t,option:c(c(s({value:`1`,description:s({content:ye(e)}),content:be(e)}),{value:`2`,description:s({content:_e(e)}),content:ve(e)}),{value:`3`,description:s({content:he(e)}),content:ge(e)})}),Se=l(`sUCZEyo`,pe,me,fe,xe)})))()}var we;function Y(){return(Y=e((()=>{we=`<evo-listbox a11ySelectedText="selected" ...input>
  <@option value="1">
    <@description>Option 1 extra info</@description>
    Option 1
  </@option>
  <@option value="2">
    <@description>Option 2 extra info</@description>
    Option 2
  </@option>
  <@option value="3">
    <@description>Option 3 extra info</@description>
    Option 3
  </@option>
</evo-listbox>
`})))()}var Te,X,Z,Q,Ee;function $(){return($=e((()=>{h(),f(),C(),T(),K(),J(),Ce(),Y(),Te={title:`building blocks/evo-listbox`,component:se,parameters:{docs:{description:{component:ce}}},argTypes:{selected:{controllable:!0,type:`string`,control:`text`,description:"The selected item in the list. Checks for equality with `value` in each `@option`"},listSelection:{type:`string`,options:[`manual (default)`,`auto`],control:`inline-radio`,description:`If manual then user will need to press enter to select an item using keyboard. Otherwise auto will automatically select as the user presses up/down`},name:{type:`string`,control:`text`,description:"Used for the `name` attribute of the native `<select>`"},a11ySelectedText:{type:{name:`string`,required:!0},control:`text`,description:`Localized text to be read by screen readers when an option is selected`,table:{defaultValue:{summary:`selected`}}},option:{description:`Attribute tag representing a list option`,"@":{value:{type:{name:`string`,required:!0},control:`text`,description:"Passed through to `value` of the underlying [HTML `<option>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option)"},disabled:{type:`boolean`,control:`boolean`,description:`Option will not be clickable, and keyboard navigation will skip over it`},description:{description:"An optional description, rendered beneath the tag content as a `<span>`","@":{"<span> attributes":{description:"All attributes and event handlers from [the native HTML `<span>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span) will be passed through to `<@description>`"}}},icon:{description:`An optional icon rendered at the start of the item`,"@":{}},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through to `<@option>`"}}},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},X=t(S,w),Z=t(G,q),Q=t(Se,we),Ee=[`Default`,`Controlled`,`withDescription`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode)`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ControlledTemplate, ControlledTemplateCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(WithDescriptionTemplate, WithDescriptionTemplateCode)`,...Q.parameters?.docs?.source}}}})))()}$();export{Z as Controlled,X as Default,Ee as __namedExportsOrder,Te as default,Q as withDescription};
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./utils-lkvhDUm_.js";import{$ as ee,A as te,D as n,E as ne,L as re,O as r,Q as i,R as ie,c as ae,i as a,it as oe,k as o,st as se,t as s,w as ce}from"./dom-Y_uBEq9O.js";import{a as le,i as ue,n as de,r as fe,t as pe}from"./evo-icon-attention-filled-16-pwU2XNcI.js";import{a as me,c as he,d as ge,f as _e,h as ve,i as ye,l as be,m as xe,n as Se,o as Ce,p as we,r as Te,s as Ee,t as De,u as Oe}from"./evo-icon-information-filled-16-C-vbx1hk.js";var c;function l(){return(l=e((()=>{c=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-inline-notice
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.0.0
    </span>
</h1>

A message tied to a single element, such as a field, tile or row, for guidance, reminders or validation. Wrap each paragraph of its content in a \`<p>\`. A \`status\` adds its icon, which needs an \`a11yText\`; without one it's a general notice with no icon.

## Examples and Documentation

- [Storybook](https://opensource.ebay.com/evo-web/marko/?path=/story/notices-tips-evo-inline-notice)
- [Storybook Docs](https://opensource.ebay.com/evo-web/marko/?path=/docs/notices-tips-evo-inline-notice)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-inline-notice/examples)
`})))()}function u(){return(u=e((()=>{})))()}function d(){return(d=e((()=>{u()})))()}var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,ke,F,I;function L(){return(L=e((()=>{a(),le(),Oe(),me(),ve(),d(),f=`<div><!><div class=inline-notice__main><!></div></div>`,p=` D%bD%m`,m=ie(2),h=r(12,e=>ge(e.a,{a11yText:e._._.i}),e=>e._._,`J0`),g=e=>{h(e),_e(e.a)},_=r(12,e=>De(e.a,{a11yText:e._._.i}),e=>e._._,`J1`),v=e=>{_(e),Se(e.a)},y=r(12,e=>Ce(e.a,{a11yText:e._._.i}),e=>e._._,`J2`),b=e=>{y(e),Ee(e.a)},x=r(12,e=>pe(e.a,{a11yText:e._._.i}),e=>e._._,`J3`),S=e=>{x(e),de(e.a)},C=i(0,fe,(e=>`/${e}&`)(ue),S,he,(e=>`/${e}&`)(be),b,Te,(e=>`/${e}&`)(ye),v,we,(e=>`/${e}&`)(xe),g),w=ee(1,0,e=>C(e,e._.g===`attention`?0:e._.g===`confirmation`?1:e._.g===`information`?2:3)),T=w,E=oe(7,e=>ae(e.a,[`inline-notice`,e.g&&`inline-notice--${e.g}`,e.f])),D=o(5,E),O=i(1,`<span class=inline-notice__header></span>`,` `,T),k=o(6,e=>{O(e,+!e.g),E(e),w(e)}),A=se(`J4`,e=>ne(e,`a`)),j=o(10,e=>{ce(e,`a`,e.k,{class:1}),A(e)}),M=re(2),N=M,P=(e,t)=>{j(e,(({a11yText:e,class:t,content:ee,status:te,...n})=>n)(t)),D(e,t.class),k(e,t.status),F(e,t.a11yText),N(e,t.content)},ke=n(x,y,_,h),F=o(8,ke),I=s(`J`,f,p,0,P)})))()}function Ae(e){m(e.a,B(e))}var R,z,B,V,H;function U(){return(U=e((()=>{L(),a(),R=f,z=(e=>`/${e}&`)(p),B=te(`fDzvq_E`,`<p><a href=#>Add required aspects</a> to keep your item live.</p>`),V=o(2,e=>{let t={status:`attention`,a11yText:`Attention`,...e.c};F(e.a,t.a11yText),D(e.a,t.class),k(e.a,t.status),j(e.a,(({a11yText:e,class:t,content:ee,status:te,...n})=>n)(t))}),H=s(`cKuuEhU`,R,z,Ae,V)})))()}var W;function G(){return(G=e((()=>{W=`import type { Input as NoticeInput } from "../index.marko";
export type Input = NoticeInput;

<evo-inline-notice status="attention" a11yText="Attention" ...input>
  <p><a href="#">Add required aspects</a> to keep your item live.</p>
</evo-inline-notice>
`})))()}function je(e){m(e.a,J(e)),F(e.a),D(e.a),k(e.a),j(e.a,{})}var K,q,J,Y;function X(){return(X=e((()=>{L(),a(),K=f,q=(e=>`/${e}&`)(p),J=te(`bESBRlf`,`<p>Your price has been updated.</p>`),Y=s(`OJpATwM`,K,q,je)})))()}var Me;function Ne(){return(Ne=e((()=>{Me=`<evo-inline-notice>
  <p>Your price has been updated.</p>
</evo-inline-notice>
`})))()}var Pe,Z,Q,Fe;function $(){return($=e((()=>{l(),L(),U(),G(),X(),Ne(),Pe={title:`notices & tips/evo-inline-notice`,component:I,parameters:{docs:{description:{component:c}}},argTypes:{status:{control:`select`,options:[`attention`,`confirmation`,`information`,`warning`],description:`Shows the status's icon and color. Leave it out for a general notice with no icon.`},a11yText:{control:`text`,description:'Accessible name for the status icon, such as `"Attention"`. Required with `status`.'},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},Z=t(H,W),Q=t(Y,Me),Fe=[`Default`,`General`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(GeneralTemplate, GeneralCode)`,...Q.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as General,Fe as __namedExportsOrder,Pe as default};
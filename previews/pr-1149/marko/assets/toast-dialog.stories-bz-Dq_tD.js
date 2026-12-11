import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{$ as n,A as r,E as i,L as a,P as ee,Q as te,R as ne,T as re,Z as o,a as ie,at as s,c,ct as l,i as u,it as d,k as f,n as p,o as ae,rt as oe,s as se,t as ce,tt as le,w as ue}from"./dom-x9nW9diy.js";import{n as de,r as fe,t as pe}from"./controllable.feat-Dw_Xg_Dl.js";import{i as me,n as he,o as ge,r as _e,t as ve}from"./evo-button-BNweVygk.js";import{i as ye,n as be,t as xe}from"./evo-icon-button-DxsdNekw.js";import{a as Se,i as Ce,n as we,r as Te,t as Ee}from"./evo-icon-close-16-DvFf702n.js";var m;function h(){return(h=e((()=>{m=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-toast-dialog
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v2.1.0
    </span>
</h1>

A non-modal toast dialog that slides up from the bottom of the page. Used for non-blocking notifications that the user needs to see.

Uses a native \`<dialog>\` element opened non-modally via \`.show()\`, with \`aria-live="polite"\` for screen reader announcements.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/evo-marko/?path=/story/navigation-disclosure-evo-toast-dialog)
- [Storybook Docs](https://ebay.github.io/evo-web/evo-marko/?path=/docs/navigation-disclosure-evo-toast-dialog)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-toast-dialog/examples)
`})))()}function g(){return(g=e((()=>{})))()}function _(){return(_=e((()=>{g()})))()}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,De,I,L,Oe,R,ke,z,Ae,je,Me,Ne,B,Pe,Fe,Ie,V,Le,H,Re,U,W,G,ze;function K(){return(K=e((()=>{ye(),u(),fe(),de(),pe(),Se(),_(),v=(e=>`<dialog role=dialog aria-modal=false aria-live=polite closedby=closerequest><div class=toast-dialog__window><div class=toast-dialog__header><!>${e}</div><div class=toast-dialog__main><!></div><!></div></dialog>`)(be),y=(e=>` F%b/${e}&lD%l%m`)(`b1c`),b=ne(3),x=e=>{we(e.a),Ee(e.a,{})},S=r(`hb1`,Te,(e=>`/${e}&`)(Ce),x),C=l(`hb2`,e=>i(e,`a`)),w=n(4,0,e=>{re(e,`a`,e._.n,{class:1}),C(e)}),T=e=>{w._(e),E._(e)},E=n(4,0,e=>c(e.a,[`toast-dialog__footer`,e._.o])),D=d(23,e=>c(e.a,[`toast-dialog`,!e.v&&`toast-dialog--close`,e.k])),O=l(`hb3`,e=>{if(e.v&&!e.a.open){let t=document.activeElement;e.a.show(),t?.focus()}e.v&&!(`closedBy`in HTMLDialogElement.prototype)&&document.addEventListener(`keydown`,({key:t,defaultPrevented:n})=>{t===`Escape`&&!n&&k(e,!1)},{signal:ie(e,0)})}),k=le(21,e=>{ae(e,0),D(e),O(e)}),A=d(9,e=>k(e,e.h,e.i)),j=f(7,A),M=f(8,A),N=d(25,e=>se(e.a,`aria-labelledby`,e.r?`${e.r} ${e.y}`:e.y)),P=a(1),F=d(30,e=>P(e,e.a3,t=>({...e.a1,id:e.y,class:[`toast-dialog__title`,e.a2]})),3),De=f(24,e=>{N(e),F(e)}),I=f(17,N),L=f(10,D),Oe=l(`hb4`,e=>{oe(e.a,`cancel`,function(t,n){t.preventDefault(),k(e,!1),e.s&&e.s(t,n)}),oe(e.a,`animationend`,function(t,n){t.target===n&&!e.v&&n.close(),e.t&&e.t(t,n)})}),R=Oe,ke=l(`hb5`,e=>i(e,`a`)),z=f(20,e=>{ue(e,`a`,{...e.u,open:null},{role:1,"aria-modal":1,"aria-live":1,closedby:1,"aria-labelledby":1,class:1,"on-cancel":1,"on-animationend":1},ee),ke(e)}),Ae=f(29,F),je=(e,t)=>Ae(e,t===void 0?`h2`:t),Me=f(27,F),Ne=f(28,F),B=f(15,e=>xe(e.c,{...e.p,transparent:!0,class:[`toast-dialog__close`,e.p.class],onClick:G(e),content:S(e)})),Pe=a(3),Fe=Pe,Ie=te(4,`<div></div>`,` `,T),V=f(13,e=>{Re(e,e.n?.class),Ie(e,+!e.n),w(e)}),Le=(e,t)=>{z(e,(({"aria-labelledby":e,class:t,close:n,content:r,footer:i,header:a,onAnimationEnd:ee,onCancel:te,open:ne,openChange:re,...o})=>o)(t)),j(e,t.open),M(e,t.openChange),L(e,t.class),H(e,t.header),V(e,t.footer),B(e,t.close),Fe(e,t.content),I(e,t[`aria-labelledby`]),U(e,t.onCancel),W(e,t.onAnimationEnd)},H=(e,t)=>{Me(e,(({as:e,...t})=>t)(t)),De(e,t.id||o(e,`Jy`)),je(e,t.as),Ne(e,t.class)},Re=f(14,E),U=f(18),W=f(19),G=e=>function(t,n){e.a.requestClose(),e.p.onClick&&e.p.onClick(t,n)},s.hb0=G,ze=ce(`hb`,v,y,R,Le)})))()}function Be(e){he(e.a),ve(e.a,{onClick:Z(e),content:Ke(e)}),R(e.b),H(e.b,p({content:We(e)})),B(e.b,p({a11yText:`Close Toast`})),V(e.b,p({content:Je(e)})),b(e.b,Ge(e)),M(e.b,X(e))}var Ve,He,Ue,We,Ge,Ke,qe,Je,q,J,Ye,Xe,Ze,Y,X,Z,Qe;function Q(){return(Q=e((()=>{K(),ge(),u(),Ve=((e,t)=>`<!>${e}${t}`)(_e,v),He=((e,t)=>`b/${e}&/${t}&`)(me,y),Ue=r(`iRdE4rF`,`Close`),We=r(`GweLG3y`,`Heading`),Ge=r(`z_v4xuB`,`<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p><p><a href=http://www.ebay.com>www.ebay.com</a></p>`),Ke=r(`SGN4mNe`,`Open Toast`),qe=e=>{he(e.a),ve(e.a,{onClick:Y(e),content:Ue(e)})},Je=r(`YEjpkxm`,(e=>`<!>${e}<!>`)(_e),(e=>`b/${e}&b`)(me),qe),q=le(7,e=>j(e.b,e.h)),J=d(6,e=>q(e,e.e,e.f)),Ye=f(4,J),Xe=f(5,J),Ze=f(3,e=>{I(e.b,e.d[`aria-labelledby`]),L(e.b,e.d.class),W(e.b,e.d.onAnimationEnd),U(e.b,e.d.onCancel),z(e.b,(({"aria-labelledby":e,class:t,close:n,content:r,footer:i,header:a,onAnimationEnd:ee,onCancel:te,open:ne,openChange:re,...o})=>o)(e.d)),Ye(e,e.d.open),Xe(e,e.d.openChange)}),Y=e=>function(){q(e._,!1)},X=e=>t=>q(e,t),Z=e=>function(){q(e,!0)},s.mgD0IZK=Y,s.woTkreW=X,s.btnvzdx=Z,Qe=ce(`zYRnYsu`,Ve,He,Be,Ze)})))()}var $e;function et(){return(et=e((()=>{$e=`import { type Input as ToastDialogInput } from "<evo-toast-dialog>";
export interface Input extends ToastDialogInput {}

<let/open:=input.open>

<evo-button onClick() {
  open = true;
}>
  Open Toast
</evo-button>

<evo-toast-dialog ...input open:=open>
  <@header>Heading</@header>
  <@close a11yText="Close Toast"/>
  <@footer>
    <evo-button onClick() {
      open = false;
    }>
      Close
    </evo-button>
  </@footer>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
  <p><a href="http://www.ebay.com">www.ebay.com</a></p>
</evo-toast-dialog>
`})))()}var tt,$,nt;function rt(){return(rt=e((()=>{h(),K(),Q(),et(),tt={title:`navigation & disclosure/evo-toast-dialog`,component:ze,parameters:{docs:{description:{component:m}}},argTypes:{open:{type:`boolean`,controllable:!0,description:`Whether the toast dialog is open`,table:{defaultValue:{summary:`false`}}},header:{description:`The header content rendered inside the toast dialog title (required)`,"@":{as:{type:`string`,description:"The heading element to use for the title. Defaults to `h2`"},"<h2> attributes":{description:`All attributes and event handlers from the heading element will be passed through`}}},footer:{description:`Optional footer content rendered below the toast dialog main content area`,"@":{"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},close:{description:"Close button rendered in the toast dialog header (required). Pass `a11yText` for the accessible label","@":{a11yText:{type:{name:`string`,required:!0},description:`Accessible label for the close button`},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},"<dialog> attributes":{description:"All attributes and event handlers from [the native HTML `<dialog>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) will be passed through"}}},$=t(Qe,$e),nt=[`Default`],$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultCode)`,...$.parameters?.docs?.source}}}})))()}rt();export{$ as Default,nt as __namedExportsOrder,tt as default};
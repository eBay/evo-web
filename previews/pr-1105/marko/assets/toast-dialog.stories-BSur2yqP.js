import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{$ as n,A as r,E as i,L as a,P as ee,Q as te,R as ne,T as re,Z as o,a as ie,at as s,c,i as l,it as u,k as d,n as f,o as ae,rt as p,s as oe,st as m,t as se,tt as ce,w as le}from"./dom-BzvT7IaP.js";import{n as ue,r as de,t as fe}from"./controllable.feat-BBjb339P.js";import{i as pe,n as me,o as he,r as ge,t as _e}from"./evo-button-d9FEzQG5.js";import{i as ve,n as ye,t as be}from"./evo-icon-button-EhZVBYug.js";import{a as xe,i as Se,n as Ce,r as we,t as Te}from"./evo-icon-close-16-C27xX3KO.js";var h;function g(){return(g=e((()=>{h=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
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
`})))()}function _(){return(_=e((()=>{})))()}function v(){return(v=e((()=>{_()})))()}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,Ee,F,De,I,L,Oe,R,ke,z,Ae,je,Me,Ne,B,Pe,Fe,Ie,V,Le,H,Re,U,W,G,ze;function K(){return(K=e((()=>{ve(),l(),de(),ue(),fe(),xe(),v(),y=(e=>`<dialog role=dialog aria-modal=false aria-live=polite closedby=closerequest><div class=toast-dialog__window><div class=toast-dialog__header><!>${e}</div><div class=toast-dialog__main><!></div><!></div></dialog>`)(ye),b=(e=>` F%b/${e}&lD%l%m`)(`b%c`),x=ne(3),S=e=>{Ce(e.a),Te(e.a,{})},C=r(`ib1`,we,(e=>`/${e}&`)(Se),S),w=m(`ib2`,e=>i(e,`a`)),T=n(4,0,e=>{re(e,`a`,e._.n,{class:1}),w(e)}),E=e=>{T._(e),D._(e)},D=n(4,0,e=>c(e.a,[`toast-dialog__footer`,e._.o])),O=u(23,e=>c(e.a,[`toast-dialog`,!e.v&&`toast-dialog--close`,e.k])),k=m(`ib3`,e=>{if(e.v&&!e.a.open){let t=document.activeElement;e.a.show(),t?.focus()}e.v&&!(`closedBy`in HTMLDialogElement.prototype)&&document.addEventListener(`keydown`,({key:t,defaultPrevented:n})=>{t===`Escape`&&!n&&A(e,!1)},{signal:ie(e,0)})}),A=ce(21,e=>{ae(e,0),O(e),k(e)}),j=u(9,e=>A(e,e.h,e.i)),M=d(7,j),N=d(8,j),P=u(25,e=>oe(e.a,`aria-labelledby`,e.r?`${e.r} ${e.y}`:e.y)),Ee=a(1),F=u(30,e=>Ee(e,e.a3,t=>({...e.a1,id:e.y,class:[`toast-dialog__title`,e.a2]})),3),De=d(24,e=>{P(e),F(e)}),I=d(17,P),L=d(10,O),Oe=m(`ib4`,e=>{p(e.a,`cancel`,function(t,n){t.preventDefault(),A(e,!1),e.s&&e.s(t,n)}),p(e.a,`animationend`,function(t,n){t.target===n&&!e.v&&n.close(),e.t&&e.t(t,n)})}),R=Oe,ke=m(`ib5`,e=>i(e,`a`)),z=d(20,e=>{le(e,`a`,{...e.u,open:null},{role:1,"aria-modal":1,"aria-live":1,closedby:1,"aria-labelledby":1,class:1,"on-cancel":1,"on-animationend":1},ee),ke(e)}),Ae=d(29,F),je=(e,t)=>Ae(e,t===void 0?`h2`:t),Me=d(27,F),Ne=d(28,F),B=d(15,e=>be(e.c,{...e.p,emphasis:`borderless`,class:[`toast-dialog__close`,e.p.class],onClick:G(e),content:C(e)})),Pe=a(3),Fe=Pe,Ie=te(4,`<div></div>`,` `,E),V=d(13,e=>{Re(e,e.n?.class),Ie(e,+!e.n),T(e)}),Le=(e,t)=>{z(e,(({"aria-labelledby":e,class:t,close:n,content:r,footer:i,header:a,onAnimationEnd:ee,onCancel:te,open:ne,openChange:re,...o})=>o)(t)),M(e,t.open),N(e,t.openChange),L(e,t.class),H(e,t.header),V(e,t.footer),B(e,t.close),Fe(e,t.content),I(e,t[`aria-labelledby`]),U(e,t.onCancel),W(e,t.onAnimationEnd)},H=(e,t)=>{Me(e,(({as:e,...t})=>t)(t)),De(e,t.id||o(e,`Jy`)),je(e,t.as),Ne(e,t.class)},Re=d(14,D),U=d(18),W=d(19),G=e=>function(t,n){e.a.requestClose(),e.p.onClick&&e.p.onClick(t,n)},s.ib0=G,ze=se(`ib`,y,b,R,Le)})))()}function Be(e){me(e.a),_e(e.a,{onClick:Z(e),content:Ke(e)}),R(e.b),H(e.b,f({content:We(e)})),B(e.b,f({a11yText:`Close Toast`})),V(e.b,f({content:Je(e)})),x(e.b,Ge(e)),N(e.b,X(e))}var Ve,He,Ue,We,Ge,Ke,qe,Je,q,J,Ye,Xe,Ze,Y,X,Z,Qe;function Q(){return(Q=e((()=>{K(),he(),l(),Ve=((e,t)=>`<!>${e}${t}`)(ge,y),He=((e,t)=>`b/${e}&/${t}&`)(pe,b),Ue=r(`iRdE4rF`,`Close`),We=r(`GweLG3y`,`Heading`),Ge=r(`z_v4xuB`,`<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p><p><a href=http://www.ebay.com>www.ebay.com</a></p>`),Ke=r(`SGN4mNe`,`Open Toast`),qe=e=>{me(e.a),_e(e.a,{onClick:Y(e),content:Ue(e)})},Je=r(`YEjpkxm`,(e=>`<!>${e}<!>`)(ge),(e=>`b/${e}&b`)(pe),qe),q=ce(7,e=>M(e.b,e.h)),J=u(6,e=>q(e,e.e,e.f)),Ye=d(4,J),Xe=d(5,J),Ze=d(3,e=>{I(e.b,e.d[`aria-labelledby`]),L(e.b,e.d.class),W(e.b,e.d.onAnimationEnd),U(e.b,e.d.onCancel),z(e.b,(({"aria-labelledby":e,class:t,close:n,content:r,footer:i,header:a,onAnimationEnd:ee,onCancel:te,open:ne,openChange:re,...o})=>o)(e.d)),Ye(e,e.d.open),Xe(e,e.d.openChange)}),Y=e=>function(){q(e._,!1)},X=e=>t=>q(e,t),Z=e=>function(){q(e,!0)},s.mgD0IZK=Y,s.woTkreW=X,s.btnvzdx=Z,Qe=se(`zYRnYsu`,Ve,He,Be,Ze)})))()}var $e;function et(){return(et=e((()=>{$e=`import { type Input as ToastDialogInput } from "<evo-toast-dialog>";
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
`})))()}var tt,$,nt;function rt(){return(rt=e((()=>{g(),K(),Q(),et(),tt={title:`navigation & disclosure/evo-toast-dialog`,component:ze,parameters:{docs:{description:{component:h}}},argTypes:{open:{type:`boolean`,controllable:!0,description:`Whether the toast dialog is open`,table:{defaultValue:{summary:`false`}}},header:{description:`The header content rendered inside the toast dialog title (required)`,"@":{as:{type:`string`,description:"The heading element to use for the title. Defaults to `h2`"},"<h2> attributes":{description:`All attributes and event handlers from the heading element will be passed through`}}},footer:{description:`Optional footer content rendered below the toast dialog main content area`,"@":{"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},close:{description:"Close button rendered in the toast dialog header (required). Pass `a11yText` for the accessible label","@":{a11yText:{type:{name:`string`,required:!0},description:`Accessible label for the close button`},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},"<dialog> attributes":{description:"All attributes and event handlers from [the native HTML `<dialog>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) will be passed through"}}},$=t(Qe,$e),nt=[`Default`],$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultCode)`,...$.parameters?.docs?.source}}}})))()}rt();export{$ as Default,nt as __namedExportsOrder,tt as default};
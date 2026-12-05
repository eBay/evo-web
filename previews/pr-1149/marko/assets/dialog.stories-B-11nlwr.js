import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{$ as n,A as r,E as i,L as ee,P as te,Q as a,R as ne,T as re,Z as ie,a as ae,at as o,b as oe,c as s,ct as c,i as l,it as u,k as d,n as f,o as se,rt as ce,s as le,t as p,tt as m,w as ue}from"./dom-x9nW9diy.js";import{n as de,r as fe,t as pe}from"./controllable.feat-Dw_Xg_Dl.js";import{i as me,n as h,o as he,r as g,t as _}from"./evo-button-BNweVygk.js";import{t as ge}from"./dialog-BYWvBqS_.js";import{i as _e,n as ve,t as ye}from"./evo-icon-button-DxsdNekw.js";import{a as be,i as xe,n as Se,r as Ce,t as we}from"./evo-icon-chevron-left-16-mb7jXw2G.js";import{a as Te,i as Ee,n as De,r as Oe,t as ke}from"./evo-icon-close-16-DvFf702n.js";var Ae;function je(){return(je=e((()=>{Ae=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-dialog
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.2.0
    </span>
</h1>

A native HTML \`<dialog>\` component that opens as a modal with backdrop scrim, close animation, and cancel support.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/navigation-disclosure-evo-dialog)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/navigation-disclosure-evo-dialog)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-dialog/examples)
`})))()}function Me(){return(Me=e((()=>{ge()})))()}var v,y,Ne,b,Pe,Fe,Ie,Le,x,Re,ze,S,Be,Ve,C,He,Ue,We,Ge,Ke,qe,w,Je,T,Ye,E,D,Xe,O,k,A,j,Ze,Qe,M,$e,N,P,F,et,I,tt,L,nt,R,rt,z,it,at,ot,B,st,ct,lt,V,ut,dt,ft,pt,mt,ht,H,gt,U,W,G,_t;function K(){return(K=e((()=>{_e(),l(),fe(),be(),de(),pe(),Te(),Me(),v=(e=>`<dialog><!><div class=dialog__header><!><!>${e}</div><div class=dialog__main><!></div><!></dialog>`)(ve),y=(e=>` D%bD%b%b/${e}&lD%l%l`)(`b1c`),Ne=[`wide`,`narrow`,`large`],b=ne(5),Pe=e=>{De(e.a),ke(e.a,{})},Fe=r(`u1`,Oe,(e=>`/${e}&`)(Ee),Pe),Ie=e=>{Se(e.a),we(e.a,{})},Le=r(`u2`,Ce,(e=>`/${e}&`)(xe),Ie),x=n(2,0,e=>ye(e.a,{...e._.u,class:[`dialog__prev`,e._.u.class],content:Le(e)})),Re=x,ze=c(`u3`,e=>i(e,`a`)),S=n(6,0,e=>{re(e,`a`,e._.r,{class:1}),ze(e)}),Be=e=>{S._(e),Ve._(e)},Ve=n(6,0,e=>s(e.a,[`dialog__footer`,e._.s])),C=u(1,e=>oe(e.a,{...e._.ab,"background-image":e._.a8&&`url(${e._.a8})`,"background-position":e._.a9}),2),He=n(1,0,C),Ue=e=>{He._(e),We._(e),Ge._(e),Ke._(e),w._(e)},We=n(1,0,C),Ge=n(1,0,e=>s(e.a,[`dialog__image`,e._.aa])),Ke=n(1,0,C),qe=c(`u4`,e=>i(e,`a`)),w=n(1,0,e=>{re(e,`a`,e._.ac,{class:1,style:1}),qe(e)}),Je=c(`u5`,e=>{e.a2&&!(`closedBy`in HTMLDialogElement.prototype)&&(e.a1===`any`?e.a.addEventListener(`click`,t=>{t.target===e.a&&O(e,!1)},{signal:ae(e,0)}):e.a1===`none`&&e.a.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.preventDefault()},{signal:ae(e,0)}))}),T=u(30,e=>{se(e,0),Je(e)}),Ye=d(27,e=>{le(e.a,`closedby`,e.a1),T(e)}),E=(e,t)=>Ye(e,t===void 0?`any`:t),D=u(31,e=>s(e.a,[`dialog`,!e.a2&&`dialog--close`,e.n&&Ne.includes(e.n)&&`dialog--${e.n}`,e.o&&`dialog--expressive`,e.m]),3),Xe=c(`u6`,e=>{e.a2&&!e.a.open&&e.a.showModal()}),O=m(28,e=>{T(e),D(e),Xe(e)}),k=u(11,e=>O(e,e.j,e.k)),A=d(9,k),j=d(10,k),Ze=u(33,e=>le(e.a,`aria-labelledby`,e.w?`${e.w} ${e.a6}`:e.a6)),Qe=ee(3),M=u(42,e=>Qe(e,e.ad||`h2`,t=>({...e.ae,id:e.a6,class:[`dialog__title`,e.af]})),3),$e=d(32,e=>{Ze(e),M(e)}),N=d(22,Ze),P=d(12,D),F=d(13,D),et=a(1,`<div></div>`,` `,Ue),I=d(14,e=>{dt(e,(({class:e,position:t,src:n,style:r,...i})=>i)(e.o||{})),ft(e,e.o?.src),pt(e,e.o?.position),mt(e,e.o?.class),ht(e,e.o?.style),et(e,+!e.o),D(e)}),tt=c(`u7`,e=>{ce(e.a,`cancel`,function(t,n){t.preventDefault(),O(e,!1),e.y&&e.y(t,n)}),ce(e.a,`animationend`,function(t,n){t.target===n&&!e.a2&&n.close(),e.z&&e.z(t,n)})}),L=tt,nt=c(`u8`,e=>i(e,`a`)),R=d(26,e=>{ue(e,`a`,{...e.a0,open:null},{closedby:1,"aria-labelledby":1,class:1,"on-cancel":1,"on-animationend":1},te),nt(e)}),rt=a(2,(e=>`<!>${e}<!>`)(ve),(e=>`b/${e}&b`)(`b1c`),Re),z=d(20,e=>{rt(e,+!e.u),x(e)}),it=d(39,M),at=d(40,M),ot=d(41,M),B=d(19,e=>ye(e.e,{...e.t,class:[`dialog__close`,e.t.class],onClick:G(e),content:Fe(e)})),st=ee(5),ct=st,lt=a(6,`<div></div>`,` `,Be),V=d(17,e=>{gt(e,e.r?.class),lt(e,+!e.r),S(e)}),ut=(e,t)=>{R(e,(({"aria-labelledby":e,banner:t,class:n,close:r,closedby:i,content:ee,footer:te,header:a,onAnimationEnd:ne,onCancel:re,open:ie,openChange:ae,previous:o,size:oe,...s})=>s)(t)),A(e,t.open),j(e,t.openChange),P(e,t.class),F(e,t.size),I(e,t.banner),H(e,t.header),V(e,t.footer),B(e,t.close),z(e,t.previous),ct(e,t.content),N(e,t[`aria-labelledby`]),E(e,t.closedby),U(e,t.onCancel),W(e,t.onAnimationEnd)},dt=d(38,w),ft=d(34,He),pt=d(35,We),mt=d(36,Ge),ht=d(37,Ke),H=(e,t)=>{at(e,(({as:e,...t})=>t)(t)),$e(e,t.id||ie(e,`Ja6`)),it(e,t.as),ot(e,t.class)},gt=d(18,Ve),U=d(24),W=d(25),G=e=>function(t,n){e.a.requestClose(),e.t.onClick&&e.t.onClick(t,n)},o.u0=G,_t=p(`u`,v,y,L,ut)})))()}function vt(e){h(e.a),_(e.a,{onClick:kt(e),content:Ct(e)}),L(e.b),H(e.b,f({content:xt(e)})),B(e.b,f({a11yText:`Close Dialog`})),b(e.b,St(e)),j(e.b,Ot(e))}var yt,bt,xt,St,Ct,q,wt,Tt,Et,Dt,Ot,kt,At;function jt(){return(jt=e((()=>{K(),he(),l(),yt=((e,t)=>`<!>${e}${t}`)(g,v),bt=((e,t)=>`b/${e}&/${t}&`)(me,y),xt=r(`MNPzHoS`,`Dialog Title`),St=r(`xcwmxct`,`<p>This is the default dialog content.</p>`),Ct=r(`paBJeFS`,`Open Dialog`),q=m(7,e=>A(e.b,e.h)),wt=u(6,e=>q(e,e.e,e.f)),Tt=d(4,wt),Et=d(5,wt),Dt=d(3,e=>{N(e.b,e.d[`aria-labelledby`]),I(e.b,e.d.banner),P(e.b,e.d.class),E(e.b,e.d.closedby),V(e.b,e.d.footer),W(e.b,e.d.onAnimationEnd),U(e.b,e.d.onCancel),z(e.b,e.d.previous),F(e.b,e.d.size),R(e.b,(({"aria-labelledby":e,banner:t,class:n,close:r,closedby:i,content:ee,footer:te,header:a,onAnimationEnd:ne,onCancel:re,open:ie,openChange:ae,previous:o,size:oe,...s})=>s)(e.d)),Tt(e,e.d.open),Et(e,e.d.openChange)}),Ot=e=>t=>q(e,t),kt=e=>function(){q(e,!0)},o.pLUCYHQ=Ot,o.zJG02Nr=kt,At=p(`l2PEQiU`,yt,bt,vt,Dt)})))()}var Mt;function Nt(){return(Nt=e((()=>{Mt=`import { type Input as DialogInput } from "<evo-dialog>";
export interface Input extends DialogInput {}

<let/open:=input.open>

<evo-button onClick() {
  open = true;
}>
  Open Dialog
</evo-button>

<evo-dialog ...input open:=open>
  <@header>Dialog Title</@header>
  <@close a11yText="Close Dialog"/>
  <p>This is the default dialog content.</p>
</evo-dialog>
`})))()}function Pt(e){h(e.a),_(e.a,{onClick:Gt(e),content:zt(e)}),L(e.b),I(e.b,f({src:`https://ir.ebaystatic.com/cr/v/c01/skin/docs/tb-landscape-pic.jpg`,position:`top`})),H(e.b,f({content:Lt(e)})),B(e.b,f({a11yText:`Close Dialog`})),b(e.b,Rt(e)),j(e.b,Wt(e))}var Ft,It,Lt,Rt,zt,J,Bt,Vt,Ht,Ut,Wt,Gt,Kt;function qt(){return(qt=e((()=>{K(),he(),l(),Ft=((e,t)=>`<!>${e}${t}`)(g,v),It=((e,t)=>`b/${e}&/${t}&`)(me,y),Lt=r(`Y5xtivr`,`Dialog Title`),Rt=r(`P5tjIs3`,`<p>This dialog uses a banner image via the src attribute.</p>`),zt=r(`cGCvuCU`,`Open Dialog With Banner`),J=m(7,e=>A(e.b,e.h)),Bt=u(6,e=>J(e,e.e,e.f)),Vt=d(4,Bt),Ht=d(5,Bt),Ut=d(3,e=>{N(e.b,e.d[`aria-labelledby`]),P(e.b,e.d.class),E(e.b,e.d.closedby),V(e.b,e.d.footer),W(e.b,e.d.onAnimationEnd),U(e.b,e.d.onCancel),z(e.b,e.d.previous),F(e.b,e.d.size),R(e.b,(({"aria-labelledby":e,banner:t,class:n,close:r,closedby:i,content:ee,footer:te,header:a,onAnimationEnd:ne,onCancel:re,open:ie,openChange:ae,previous:o,size:oe,...s})=>s)(e.d)),Vt(e,e.d.open),Ht(e,e.d.openChange)}),Wt=e=>t=>J(e,t),Gt=e=>function(){J(e,!0)},o.BK8o4oW=Wt,o.wbK1uER=Gt,Kt=p(`greWwxJ`,Ft,It,Pt,Ut)})))()}var Jt;function Yt(){return(Yt=e((()=>{Jt=`import { type Input as DialogInput } from "<evo-dialog>";
export interface Input extends DialogInput {}

<let/open:=input.open>

<evo-button onClick() {
  open = true;
}>
  Open Dialog With Banner
</evo-button>

<evo-dialog ...input open:=open>
  <@banner
    src="https://ir.ebaystatic.com/cr/v/c01/skin/docs/tb-landscape-pic.jpg"
    position="top"
  />
  <@header>Dialog Title</@header>
  <@close a11yText="Close Dialog"/>
  <p>This dialog uses a banner image via the src attribute.</p>
</evo-dialog>
`})))()}function Xt(e){h(e.a),_(e.a,{onClick:cn(e),content:nn(e)}),L(e.b),I(e.b,f({class:`banner-demo`,content:en(e)})),H(e.b,f({content:$t(e)})),B(e.b,f({a11yText:`Close Dialog`})),z(e.b,f({a11yText:`Back`})),b(e.b,tn(e)),j(e.b,sn(e))}var Zt,Qt,$t,en,tn,nn,Y,X,rn,an,on,sn,cn,ln;function un(){return(un=e((()=>{K(),he(),l(),Zt=((e,t)=>`<!>${e}${t}`)(g,v),Qt=((e,t)=>`b/${e}&/${t}&`)(me,y),$t=r(`E$$Iz4h`,`Dialog Title`),en=r(`y9QYH9y`,`Custom Banner`),tn=r(`FxqpfrU`,`<p>This dialog uses a custom body inside the banner slot instead of a background image.</p>`),nn=r(`AYRDQw0`,`Open Dialog With Custom Banner`),Y=m(7,e=>A(e.b,e.h)),X=u(6,e=>Y(e,e.e,e.f)),rn=d(4,X),an=d(5,X),on=d(3,e=>{N(e.b,e.d[`aria-labelledby`]),P(e.b,e.d.class),E(e.b,e.d.closedby),V(e.b,e.d.footer),W(e.b,e.d.onAnimationEnd),U(e.b,e.d.onCancel),F(e.b,e.d.size),R(e.b,(({"aria-labelledby":e,banner:t,class:n,close:r,closedby:i,content:ee,footer:te,header:a,onAnimationEnd:ne,onCancel:re,open:ie,openChange:ae,previous:o,size:oe,...s})=>s)(e.d)),rn(e,e.d.open),an(e,e.d.openChange)}),sn=e=>t=>Y(e,t),cn=e=>function(){Y(e,!0)},o.yddlo9O=sn,o.VjYrxD8=cn,ln=p(`iPGVKvZ`,Zt,Qt,Xt,on)})))()}var dn;function fn(){return(fn=e((()=>{dn=`import { type Input as DialogInput } from "<evo-dialog>";
export interface Input extends DialogInput {}

<style>
  .banner-demo {
    background: linear-gradient(90deg, #2f7ede, #17a7ce);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 24px;
    font-weight: bold;
  }
</style>

<let/open:=input.open>

<evo-button onClick() {
  open = true;
}>
  Open Dialog With Custom Banner
</evo-button>

<evo-dialog ...input open:=open>
  <@banner class="banner-demo">Custom Banner</@banner>
  <@header>Dialog Title</@header>
  <@close a11yText="Close Dialog"/>
  <@previous a11yText="Back"/>
  <p>
    This dialog uses a custom body inside the banner slot instead of a
    background image.
  </p>
</evo-dialog>
`})))()}var pn,Z,Q,$,mn;function hn(){return(hn=e((()=>{je(),K(),jt(),Nt(),qt(),Yt(),un(),fn(),pn={title:`navigation & disclosure/evo-dialog`,component:_t,parameters:{docs:{description:{component:Ae}}},argTypes:{open:{type:`boolean`,controllable:!0,description:`Whether the dialog is open`,table:{defaultValue:{summary:`false`}}},size:{type:`string`,options:[`regular (default)`,`wide`,`narrow`,`large`],control:`inline-radio`,description:`Size variant of the dialog`},closedby:{type:`string`,options:[`any`,`closerequest`,`none`],control:`inline-radio`,description:'The [`closedby=` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog#closedby) from the native `<dialog>` component. Defaults to `"any"` if not specified',table:{defaultValue:{summary:`any`}}},header:{description:`The header content rendered inside the dialog title (required)`,"@":{as:{type:`string`,description:"The heading element to use for the title. Defaults to `h2`"},"<h2> attributes":{description:`All attributes and event handlers from the heading element will be passed through`}}},footer:{description:`The footer content rendered below the dialog main content area`,"@":{"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},close:{description:"Close button rendered in the dialog header (required). Pass `a11yText` for the accessible label","@":{a11yText:{type:{name:`string`,required:!0},description:`Accessible label for the close button`},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},previous:{description:`Optional previous/back button rendered in the header`,"@":{a11yText:{type:{name:`string`,required:!0},description:`Accessible label for the previous button`},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},banner:{description:`Optional banner image displayed at the top of the dialog`,"@":{src:{type:`string`,description:`URL of the banner image`},position:{type:`string`,description:"Position of the image within the banner area using the CSS `background-position` property. Options include [keywords, lengths, and edge distances](https://developer.mozilla.org/en-US/docs/Web/CSS/background-position)"},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},"<dialog> attributes":{description:"All attributes and event handlers from [the native HTML `<dialog>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) will be passed through"}}},Z=t(At,Mt),Q=t(Kt,Jt),$=t(ln,dn),mn=[`Default`,`Banner`,`CustomBanner`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(BannerTemplate, BannerTemplateCode)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(CustomBannerTemplate, CustomBannerTemplateCode)`,...$.parameters?.docs?.source}}}})))()}hn();export{Q as Banner,$ as CustomBanner,Z as Default,mn as __namedExportsOrder,pn as default};
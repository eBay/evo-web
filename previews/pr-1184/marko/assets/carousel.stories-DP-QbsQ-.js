import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{A as n,E as ee,T as te,U as ne,V as re,Y as ie,Z as ae,_t as oe,at as r,b as se,c as ce,dt as le,et as i,ft as ue,i as a,it as o,j as s,k as c,l as de,lt as l,r as u,s as d,st as fe,t as f,u as pe,vt as p,w as me}from"./dom-BzvT7IaP.js";import{i as he,n as ge,o as _e,r as ve,t as ye}from"./evo-button-DCZAApOi.js";import{_ as be,a as xe,c as Se,d as Ce,f as we,i as Te,l as Ee,n as De,o as Oe,p as ke,r as Ae,s as je,t as Me,u as Ne,y as Pe}from"./carousel-yDW_wy5b.js";var Fe;function Ie(){return(Ie=e((()=>{Fe=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-carousel
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.1.0
    </span>
</h1>

A horizontally scrolling list of items with previous and next controls. Continuous by default, where each item sizes itself, or discrete with \`itemsPerSlide\`, where a set number fill the view. For a carousel that advances on a timer, use \`evo-autoplay-carousel\`.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/navigation-disclosure-evo-carousel)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/navigation-disclosure-evo-carousel)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-carousel/examples)

## Items out of view

Items not wholly in view, peeks included, are \`inert\` until they scroll into view: out of the tab order, hidden from assistive technology, and not clickable. The carousel never changes \`tabindex\`, so set \`tabindex="-1"\` yourself on anything that should stay out of the tab order when in view (where \`ebay-carousel\` took \`data-carousel-tabindex\`).

## Reduced motion

Presses jump rather than scroll for users who prefer reduced motion.
`})))()}function Le(){return(Le=e((()=>{Me()})))()}function m(e){Ce(e.a),je(e.e),Ae(e.e,-1),Oe(e.e,H(e)),je(e.h),Ae(e.h,1),Oe(e.h,V(e)),le(e,0,Ke),Xe(e,B(e)),Ze(e,ae(e))}var h,g,_,Re,ze,Be,Ve,v,He,y,b,Ue,x,We,S,C,w,T,Ge,E,D,O,Ke,k,qe,Je,Ye,Xe,Ze,A,j,M,N,P,F,I,Qe,L,R,z,$e,B,V,H,et;function U(){return(U=e((()=>{ke(),a(),we(),Ee(),Le(),h=((e,t,n)=>`${e}<div role=group><div class=carousel__container>${t}<div class=carousel__viewport><ul class="carousel__list carousel__list--snap"></ul></div>${n}</div></div>`)(``,Se,Se),g=((e,t,n)=>`0${e}& D D/${t}& D l/${n}&m`)(``,` b`,` b`),_=re(6,e=>d(e.a,`inert`,e._.ad[e.M]),42),Re=_,ze=fe(`k3`,e=>ee(e,`a`)),Be=c(2,e=>{te(e,`a`,e.c,{inert:1}),ze(e)}),Ve=ie(`k4`,6),v=o(31,e=>pe(e.g,{"carousel__list--slides":!!e.a4,"carousel__list--image-treatment":e.a0===`matte`,"carousel__list--image-treatment-large":e.a0===`large`})),He=c(26,v),y=(e,t)=>He(e,t===void 0?`none`:t),b=(e,t)=>d(e.c,`aria-roledescription`,t===void 0?`carousel`:t),Ue=ne(6,`<li></li>`,` `,Re,Be),x=o(29,e=>Ne(e.a,{list:Ve(e),items:e.a2,index:e.k,indexChange:e.l}),2),We=c(28,e=>{Ue(e,[e.a2]),x(e)}),S=(e,t)=>We(e,[...t||[]]),C=o(32,e=>ce(e.c,[`carousel`,e.x&&`carousel--hidden-scrollbar`,!!e.a4&&`carousel--slides`,!!(e.a4%1)&&`carousel--peek`,e.m]),2),w=o(33,e=>se(e.c,[e.n,e.v!=null&&`--carousel-gap: ${typeof e.v==`number`?`${e.v}px`:e.v}`,!!e.a4&&`--carousel-items-in-view: ${e.a4}`]),2),T=o(37,e=>de(e.f,`carousel__viewport--mask`,!e.a4&&!e.aa),1,1),Ge=c(30,e=>{C(e),w(e),T(e),v(e)}),E=o(20,e=>Ge(e,e.s?Math.max(Math.floor(e.s),1)+(e.s%1||(e.t?0:.1)):0)),D=c(18,E),O=c(19,E),Ke=ue(`k5`,(e,t)=>{qe(e,t.atStart),Je(e,t.atEnd),Ye(e,t.hidden)}),k=o(38,e=>de(e.d,`carousel__container--controls-disabled`,e.a9&&e.aa),1,1),qe=c(35,e=>{Te(e.e,e.a9),k(e)}),Je=c(36,e=>{Te(e.h,e.aa),k(e),T(e)}),Ye=c(39,_),Xe=c(40),Ze=(e,t)=>{xe(e.e,t),d(e.g,`id`,t),xe(e.h,t)},A=c(10,x),j=c(11,x),M=(e,t)=>d(e.c,`aria-label`,t),N=c(12,C),P=c(23,C),F=c(13,w),I=c(21,w),Qe=fe(`k6`,e=>ee(e,`c`)),L=c(25,e=>{me(e,`c`,e.z,{role:1,"aria-roledescription":1,"aria-label":1,class:1,style:1}),Qe(e)}),R=(e,t)=>De(e.e,t),z=(e,t)=>De(e.h,t),$e=(e,t)=>{L(e,(({a11yText:e,"aria-roledescription":t,class:n,gap:ee,hiddenScrollbar:te,imageTreatment:ne,index:re,indexChange:ie,item:ae,itemsPerSlide:oe,next:r,noPeek:se,previous:ce,style:le,...i})=>i)(t)),A(e,t.index),j(e,t.indexChange),N(e,t.class),F(e,t.style),M(e,t.a11yText),S(e,t.item),R(e,t.previous),z(e,t.next),D(e,t.itemsPerSlide),O(e,t.noPeek),I(e,t.gap),y(e,t.imageTreatment),P(e,t.hiddenScrollbar),b(e,t[`aria-roledescription`])},B=e=>function(t){let n=be(e.g,t);n!==void 0&&Pe(e.g,n)},V=e=>function(){e.ae(1)},H=e=>function(){e.ae(-1)},r.k0=B,r.k2=V,r.k1=H,et=f(`k`,h,g,m,$e)})))()}function tt(e){m(e.a);let t;p(10,1,1,n=>t=u(t,{content:W(e,{1:n})})),S(e.a,t),M(e.a,`Top products`)}var nt,rt,W,it,at;function ot(){return(ot=e((()=>{a(),U(),nt=h,rt=(e=>`/${e}&`)(g),W=s(n(`BW3HIMJ`,`<div class=demo-carousel-card>Card <!></div>`,`Db%`),{1:e=>l(e.a,e.b)}),r.BW3HIMJ=W,it=c(2,e=>{b(e.a,e.c[`aria-roledescription`]),N(e.a,e.c.class),I(e.a,e.c.gap),P(e.a,e.c.hiddenScrollbar),y(e.a,e.c.imageTreatment),A(e.a,e.c.index),j(e.a,e.c.indexChange),D(e.a,e.c.itemsPerSlide),z(e.a,e.c.next),O(e.a,e.c.noPeek),R(e.a,e.c.previous),F(e.a,e.c.style),L(e.a,(({a11yText:e,"aria-roledescription":t,class:n,gap:ee,hiddenScrollbar:te,imageTreatment:ne,index:re,indexChange:ie,item:ae,itemsPerSlide:oe,next:r,noPeek:se,previous:ce,style:le,...i})=>i)(e.c))}),at=f(`y2vFo0t`,nt,rt,tt,it)})))()}var st;function ct(){return(ct=e((()=>{st=`<style>
  .demo-carousel-card {
    align-items: center;
    background-color: var(--color-background-secondary);
    border-radius: var(--border-radius-50);
    display: flex;
    height: 120px;
    justify-content: center;
    width: 200px;
  }
</style>

<evo-carousel ...input a11yText="Top products">
  <for|i| from=1 to=10>
    <@item>
      <div class="demo-carousel-card">Card \${i}</div>
    </@item>
  </for>
</evo-carousel>
`})))()}function lt(e){m(e.a);let t;p(12,1,1,n=>t=u(t,{content:G(e,{1:n})})),S(e.a,t)}var ut,dt,G,ft,pt;function mt(){return(mt=e((()=>{a(),U(),ut=h,dt=(e=>`/${e}&`)(g),G=s(n(`rLwssvN`,`<div class=demo-carousel-slide>Card <!></div>`,`Db%`),{1:e=>l(e.a,e.b)}),r.rLwssvN=G,ft=c(2,e=>{let t={a11yText:`Top products`,itemsPerSlide:3,...e.c};M(e.a,t.a11yText),b(e.a,t[`aria-roledescription`]),N(e.a,t.class),I(e.a,t.gap),P(e.a,t.hiddenScrollbar),y(e.a,t.imageTreatment),A(e.a,t.index),j(e.a,t.indexChange),D(e.a,t.itemsPerSlide),z(e.a,t.next),O(e.a,t.noPeek),R(e.a,t.previous),F(e.a,t.style),L(e.a,(({a11yText:e,"aria-roledescription":t,class:n,gap:ee,hiddenScrollbar:te,imageTreatment:ne,index:re,indexChange:ie,item:ae,itemsPerSlide:oe,next:r,noPeek:se,previous:ce,style:le,...i})=>i)(t))}),pt=f(`RqmPRaZ`,ut,dt,lt,ft)})))()}var ht;function gt(){return(gt=e((()=>{ht=`<style>
  .demo-carousel-slide {
    align-items: center;
    background-color: var(--color-background-secondary);
    border-radius: var(--border-radius-50);
    display: flex;
    height: 120px;
    justify-content: center;
  }
</style>

<evo-carousel a11yText="Top products" itemsPerSlide=3 ...input>
  <for|i| from=1 to=12>
    <@item>
      <div class="demo-carousel-slide">Card \${i}</div>
    </@item>
  </for>
</evo-carousel>
`})))()}function _t(e){ge(e.b),ye(e.b,{onClick:wt(e),content:xt(e)}),ge(e.c),ye(e.c,{onClick:Ct(e),content:bt(e)}),m(e.d);let t;p(12,1,1,n=>t=u(t,{content:K(e,{1:n})})),S(e.d,t),M(e.d,`Top products`),D(e.d,2),j(e.d,J(e)),q(e,0)}var vt,yt,K,bt,xt,q,St,J,Ct,wt,Tt;function Et(){return(Et=e((()=>{a(),_e(),U(),vt=((e,t,n)=>`<p>Showing card <!></p>${e}${t}${n}`)(ve,ve,h),yt=((e,t,n)=>`Db%l/${e}&/${t}&/${n}&`)(he,he,g),K=s(n(`qDYfmKS`,`<div class=demo-carousel-slide>Card <!></div>`,`Db%`),{1:e=>l(e.a,e.b)}),r.qDYfmKS=K,bt=n(`Sdiy4d0`,`Jump to card 9`),xt=n(`ULl64Jz`,`Back to the start`),q=i(6,e=>{l(e.a,e.g+1),A(e.d,e.g)}),St=c(5,e=>{b(e.d,e.f[`aria-roledescription`]),N(e.d,e.f.class),I(e.d,e.f.gap),P(e.d,e.f.hiddenScrollbar),y(e.d,e.f.imageTreatment),z(e.d,e.f.next),O(e.d,e.f.noPeek),R(e.d,e.f.previous),F(e.d,e.f.style),L(e.d,(({a11yText:e,"aria-roledescription":t,class:n,gap:ee,hiddenScrollbar:te,imageTreatment:ne,index:re,indexChange:ie,item:ae,itemsPerSlide:oe,next:r,noPeek:se,previous:ce,style:le,...i})=>i)(e.f))}),J=e=>t=>q(e,t),Ct=e=>function(){q(e,8)},wt=e=>function(){q(e,0)},r.d5_2xI8=J,r.VtTFyR4=Ct,r.yWULTcZ=wt,Tt=f(`b71S47F`,vt,yt,_t,St)})))()}var Dt;function Ot(){return(Ot=e((()=>{Dt=`<style>
  .demo-carousel-slide {
    align-items: center;
    background-color: var(--color-background-secondary);
    border-radius: var(--border-radius-50);
    display: flex;
    height: 120px;
    justify-content: center;
  }
</style>

<let/index=0>

<p>Showing card \${index + 1}</p>

<evo-button onClick() {
  index = 0;
}>
  Back to the start
</evo-button>
<evo-button onClick() {
  index = 8;
}>
  Jump to card 9
</evo-button>

<evo-carousel ...input a11yText="Top products" itemsPerSlide=2 index:=index>
  <for|i| from=1 to=12>
    <@item>
      <div class="demo-carousel-slide">Card \${i}</div>
    </@item>
  </for>
</evo-carousel>
`})))()}function kt(e){m(e.a);let t;oe([`aztec-pyramid`,`falls`,`mountain`,`shoes`,`tall-cat`,`wide-cat`],n=>t=u(t,{class:`demo-carousel-image`,content:Y(e,{1:n})})),S(e.a,t),M(e.a,`Travel photos`),y(e.a,`matte`)}var At,jt,Y,Mt,Nt;function Pt(){return(Pt=e((()=>{a(),U(),At=h,jt=(e=>`/${e}&`)(g),Y=s(n(`GvcEG0r`,`<img>`,` `),{1(e){d(e.a,`alt`,e.b),d(e.a,`src`,`https://ir.ebaystatic.com/cr/v/c1/skin/image-treatment/${e.b}.jpeg`)}}),r.GvcEG0r=Y,Mt=c(2,e=>{b(e.a,e.c[`aria-roledescription`]),N(e.a,e.c.class),I(e.a,e.c.gap),P(e.a,e.c.hiddenScrollbar),A(e.a,e.c.index),j(e.a,e.c.indexChange),D(e.a,e.c.itemsPerSlide),z(e.a,e.c.next),O(e.a,e.c.noPeek),R(e.a,e.c.previous),F(e.a,e.c.style),L(e.a,(({a11yText:e,"aria-roledescription":t,class:n,gap:ee,hiddenScrollbar:te,imageTreatment:ne,index:re,indexChange:ie,item:ae,itemsPerSlide:oe,next:r,noPeek:se,previous:ce,style:le,...i})=>i)(e.c))}),Nt=f(`uBJGMWm`,At,jt,kt,Mt)})))()}var Ft;function It(){return(It=e((()=>{Ft=`<style>
  .demo-carousel-image {
    height: 120px;
    width: 200px;
  }
</style>

<evo-carousel ...input a11yText="Travel photos" imageTreatment="matte">
  <for|name|
    of=["aztec-pyramid", "falls", "mountain", "shoes", "tall-cat", "wide-cat"]
  >
    <@item class="demo-carousel-image">
      <img
        alt=name
        src=\`https://ir.ebaystatic.com/cr/v/c1/skin/image-treatment/\${name}.jpeg\`
      >
    </@item>
  </for>
</evo-carousel>
`})))()}var Lt,X,Z,Q,$,Rt;function zt(){return(zt=e((()=>{Ie(),U(),ot(),ct(),mt(),gt(),Et(),Ot(),Pt(),It(),Lt={title:`navigation & disclosure/evo-carousel`,component:et,parameters:{docs:{description:{component:Fe}}},argTypes:{a11yText:{type:{name:`string`,required:!0},control:`text`,description:"The accessible name for the carousel. Pass `null` explicitly _only_ if alternative accessibility information is present",table:{category:`accessibility attributes`}},itemsPerSlide:{type:`number`,control:`number`,description:"Makes the carousel discrete: this many items fill the view and each press moves by that many. A fraction sets how much of the next item peeks in; a whole number peeks a tenth of one unless `noPeek` is set. Leave unset for a continuous carousel where each item sizes itself"},noPeek:{type:`boolean`,description:"With a whole `itemsPerSlide`, fill the view exactly instead of peeking a tenth of the next item",table:{defaultValue:{summary:`false`}}},gap:{control:`text`,description:`Space between items, as a number of pixels or any CSS length`,table:{defaultValue:{summary:`16px`}}},imageTreatment:{type:`string`,options:[`none`,`matte`,`large`],control:`inline-radio`,description:`Applies the image treatment styles, at the default or the large corner radius`,table:{defaultValue:{summary:`none`}}},hiddenScrollbar:{type:`boolean`,description:`Hide the scrollbar that otherwise shows on hover`,table:{defaultValue:{summary:`false`}}},index:{controllable:!0,type:`number`,control:`number`,description:`Zero-based index of the first item wholly in view, reported once scrolling comes to rest. Setting it scrolls that item to the leading edge`},item:{description:`An item in the carousel`,"@":{"<li> attributes":{description:"All attributes and event handlers from [the native HTML `<li>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li) will be passed through"}}},previous:{description:`The control that scrolls backwards`,"@":{a11yText:{type:`string`,description:`Accessible label for the previous control`,table:{defaultValue:{summary:`Previous slide`}}},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},next:{description:`The control that scrolls forwards`,"@":{a11yText:{type:`string`,description:`Accessible label for the next control`,table:{defaultValue:{summary:`Next slide`}}},"<button> attributes":{description:"All attributes and event handlers from [the native HTML `<button>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button) will be passed through"}}},"aria-roledescription":{description:`a11y role description for the carousel`,table:{defaultValue:{summary:`carousel`},category:`accessibility attributes`},control:`text`},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through"}}},X=t(at,st),Z=t(pt,ht),Q=t(Tt,Dt),$=t(Nt,Ft),Rt=[`Continuous`,`Discrete`,`Controlled`,`ImageTreatment`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ContinuousTemplate, ContinuousTemplateCode)`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DiscreteTemplate, DiscreteTemplateCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ControlledTemplate, ControlledTemplateCode)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ImageTreatmentTemplate, ImageTreatmentTemplateCode)`,...$.parameters?.docs?.source}}}})))()}zt();export{X as Continuous,Q as Controlled,Z as Discrete,$ as ImageTreatment,Rt as __namedExportsOrder,Lt as default};
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{$ as n,A as ee,D as te,E as ne,L as r,O as re,Q as i,S as ie,Y as a,_ as o,at as ae,ct as s,et as oe,g as se,i as c,it as l,k as u,l as ce,nt as le,t as d,ut as f}from"./dom-x9nW9diy.js";var p;function m(){return(m=e((()=>{p=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
    <span>
        evo-character-count
    </span>
    <span style="font-weight: normal; font-size: medium; margin-bottom: -15px;">
        DS v1.0.0
    </span>
</h1>

Displays the number of grapheme characters in text relative to a maximum.

## Examples and Documentation

- [Storybook](https://opensource.ebay.com/evo-web/marko/?path=/story/building-blocks-evo-character-count)
- [Storybook Docs](https://opensource.ebay.com/evo-web/marko/?path=/docs/building-blocks-evo-character-count)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/evo-marko/src/tags/evo-character-count/examples)
`})))()}function ue(e){return _?[..._.segment(e)].length:[...e].length}var h,g,_,de,v,y,fe,b,x,pe,S,me,he,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{c(),h=`<span></span>`,g=e=>{},_=`Segmenter`in Intl?new Intl.Segmenter(void 0,{granularity:`grapheme`}):null,de=r(0,0,0,1),v=l(1,e=>de(e,e._.j,t=>[e._.l])),y=n(0,0,v),fe=e=>{y._(e),b._(e)},b=n(0,0,v),x=re(16,e=>f(e.a,e._._.f),e=>e._._,`k0`),pe=x,S=n(0,1,e=>f(e.b,e._.e)),me=e=>{S._(e),C._(e),w._(e)},he=i(2,` <span class=clipped> </span>`,`bD `,pe),C=n(0,1,e=>he(e,+!e._.f)),w=n(0,1,e=>f(e.a,e._.l)),T=s(`k1`,e=>le(e,{onMount:function(){this.inputElement=e.i?.(),this.previousAriaLive=this.inputElement?.getAttribute(`aria-live`)??null,this.inputElement?.setAttribute(`aria-live`,e.n)},onUpdate:function(){this.inputElement?.setAttribute(`aria-live`,e.n)},onDestroy:function(){this.inputElement&&(this.previousAriaLive==null?this.inputElement.removeAttribute(`aria-live`):this.inputElement.setAttribute(`aria-live`,this.previousAriaLive))}})),E=l(14,T),D=u(13,E),O=l(12,e=>D(e,e.l>e.e?`polite`:`off`)),k=u(11,e=>{O(e),w(e),b(e)}),A=l(7,e=>k(e,e.g===void 0?ue(e.d??``):e.g)),j=u(3,A),M=u(6,A),N=u(4,e=>{O(e),S(e)}),P=u(8,E),F=s(`k2`,e=>ne(e,`a`)),I=u(10,e=>{ie(e,`a`,e.k),F(e)}),L=i(0,`<!><!><!>`,`b%`,fe,`<!>/<!><!><!>`,`%c%b%`,me),R=u(9,e=>{L(e,+!e.j),y(e)}),z=(e,t)=>{I(e,(({a11yText:e,content:t,count:n,inputRef:ee,max:te,text:ne,...r})=>r)(t)),j(e,t.text),N(e,t.max),V(e,t.a11yText),M(e,t.count),P(e,t.inputRef),R(e,t.content)},B=te(x),V=u(5,e=>{C(e),B(e)}),H=d(`k`,h,` b`,g,z)})))()}function ge(e){e.a}var _e,ve,ye,be;function xe(){return(xe=e((()=>{U(),c(),_e=h,ve=(e=>`/${e}&`)(` b`),ye=u(2,e=>{V(e.a,e.c.a11yText),R(e.a,e.c.content),M(e.a,e.c.count),P(e.a,e.c.inputRef),N(e.a,e.c.max),j(e.a,e.c.text),I(e.a,(({a11yText:e,content:t,count:n,inputRef:ee,max:te,text:ne,...r})=>r)(e.c))}),be=d(`$1J7K23`,_e,ve,ge,ye)})))()}var Se;function Ce(){return(Ce=e((()=>{Se=`import type { Input as CharacterCountInput } from "<evo-character-count>";
export interface Input extends CharacterCountInput {}

<evo-character-count ...input/>
`})))()}function we(e){e.b,P(e.b,De(e)),R(e.b),M(e.b),I(e.b,{id:`my-input-charcount`}),Ae(e)}var Te,Ee,De,Oe,W,ke,Ae,je,Me,G,Ne;function Pe(){return(Pe=e((()=>{c(),U(),Te=(e=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby="my-input-description my-input-charcount" class=textbox__control id=my-input></span></span><div class="field__description field__description--group"><span id=my-input-description>Brief description</span>${e}</div></span>`)(h),Ee=(e=>`DbE mDb/${e}&m`)(` b`),De=a(`aW$IzJl`,0),Oe=(e,t)=>N(e.b,t===void 0?120:t),W=oe(8,e=>{se(e,`a`,e.i,G(e)),j(e.b,e.i)}),ke=(e,t)=>W(e,t||``),Ae=s(`vyyzrkY`,e=>o(e,`a`)),je=(e,t)=>V(e.b,t),Me=(e,t)=>{ke(e,t.value),Oe(e,t.max),je(e,t.a11yText)},G=e=>t=>W(e,t),ae.czYhZOz=G,Ne=d(`R0S0d0C`,Te,Ee,we,Me)})))()}var Fe;function Ie(){return(Ie=e((()=>{Fe=`export interface Input {
  value?: string;
  max?: number;
  a11yText?: string | null;
}
<const/{ max = 120, a11yText }=input>
<let/value=input.value || "">

<span class="field">
  <label class="field__label field__label--stacked" for="my-input">
    Field Label
  </label>
  <span class="field__control">
    <span class="textbox">
      <input/inputRef
        value:=value
        type="text"
        aria-describedby="my-input-description my-input-charcount"
        class="textbox__control"
        id="my-input"
      >
    </span>
  </span>
  <div class="field__description field__description--group">
    <span id="my-input-description">Brief description</span>
    <evo-character-count
      text=value
      max=max
      a11yText=a11yText
      inputRef=inputRef
      id="my-input-charcount"
    />
  </div>
</span>
`})))()}function Le(e){e.b,R(e.b,Ue(e)),V(e.b,null),P(e.b,We(e)),M(e.b),I(e.b,{id:`my-input-charcount`}),Je(e)}var Re,ze,K,q,Be,Ve,He,Ue,We,Ge,Ke,J,Y,qe,Je,Ye,X,Xe;function Ze(){return(Ze=e((()=>{c(),U(),Re=(e=>`<span class=field><label class="field__label field__label--stacked" for=my-input>Field Label</label><span class=field__control><span class=textbox><input type=text aria-describedby=my-input-charcount class=textbox__control id=my-input></span></span>${e}</span>`)(h),ze=(e=>`DbE m/${e}&l`)(` b`),K=l(6,e=>{ce(e.a,`field__description--attention`,e.f>e._.g),f(e.d,e._.g-e.f)}),q=re(8,e=>{f(e.c,e._.g),K(e)},0,`UIizEMi`),Be=q,Ve=u(5,e=>{f(e.b,e.f),K(e)}),He=(e,t)=>Ve(e,t[0]),Ue=ee(`L8hPzPN`,`<span class="field__description field__description--group"><!> of <!> (<!> remaining)</span>`,` D%c%c%`,Be,He),We=a(`iFc6vXL`,0),Ge=te(q),Ke=u(6,e=>{N(e.b,e.g),Ge(e)}),J=(e,t)=>Ke(e,t===void 0?120:t),Y=oe(7,e=>{se(e,`a`,e.h,X(e)),j(e.b,e.h)}),qe=(e,t)=>Y(e,t||``),Je=s(`FiAWi7E`,e=>o(e,`a`)),Ye=(e,t)=>{qe(e,t.value),J(e,t.max)},X=e=>t=>Y(e,t),ae.vYlNwK0=X,Xe=d(`EfgsoRp`,Re,ze,Le,Ye)})))()}var Qe;function $e(){return($e=e((()=>{Qe=`export interface Input {
  value?: string;
  max?: number;
}
<const/{ max = 120 }=input>
<let/value=input.value || "">

<span class="field">
  <label class="field__label field__label--stacked" for="my-input">
    Field Label
  </label>
  <span class="field__control">
    <span class="textbox">
      <input/inputRef
        value:=value
        type="text"
        aria-describedby="my-input-charcount"
        class="textbox__control"
        id="my-input"
      >
    </span>
  </span>
  <evo-character-count|count|
    text=value
    max=max
    a11yText=null
    inputRef=inputRef
    id="my-input-charcount"
  >
    <span class=[
      "field__description",
      "field__description--group",
      count > max && "field__description--attention",
    ]>
      \${count} of \${max} (\${max - count} remaining)
    </span>
  </evo-character-count>
</span>
`})))()}var et,Z,Q,$,tt;function nt(){return(nt=e((()=>{m(),U(),xe(),Ce(),Pe(),Ie(),Ze(),$e(),et={title:`building blocks/evo-character-count`,component:H,parameters:{docs:{description:{component:p}}},argTypes:{text:{type:`string`,control:`text`,description:`Text whose grapheme characters are counted. Required unless count is provided.`},count:{type:`number`,control:`number`,description:`Manual count used instead of calculating from text.`},max:{type:{name:`number`,required:!0},control:`number`,description:'Maximum number of characters allowed. The associated input receives `aria-live="polite"` when this value is exceeded.'},a11yText:{type:{name:`string`,required:!0},control:`text`,description:'Clipped text announced after the count. Often something like "characters used". Pass `null` explicitly only if alternative accessibility information is present.'},inputRef:{control:!1,description:`Native input or textarea getter whose aria-live attribute is managed by the character count.`}}},Z=t(be,Se,{text:`Hello world`,a11yText:`characters remaining`,max:120}),Q=t(Ne,Fe),$=t(Xe,Qe,{max:120}),tt=[`Default`,`InField`,`CustomText`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(IsolatedTemplate, IsolatedCode, {
  text: "Hello world",
  a11yText: "characters remaining",
  max: 120
})`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(InFieldTemplate, InFieldCode)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(CustomTextTemplate, CustomTextCode, {
  max: 120
})`,...$.parameters?.docs?.source}}}})))()}nt();export{$ as CustomText,Z as Default,Q as InField,tt as __namedExportsOrder,et as default};
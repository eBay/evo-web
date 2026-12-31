import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./utils-lkvhDUm_.js";import{A as n,D as r,E as ee,L as te,O as i,Z as ne,_ as a,at as o,et as re,g as ie,i as s,it as c,k as l,lt as ae,pt as oe,s as u,st as d,t as f,tt as se,w as ce,yt as le}from"./dom-Y_uBEq9O.js";import{i as ue,n as de,o as fe,r as pe,t as me}from"./evo-button-DRXkHPvA.js";import{t as he}from"./textbox-B7fUke5D.js";var ge;function _e(){return(_e=e((()=>{ge=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-textarea
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.0.0
    </span>
</h1>

A multiline text input field. For single-line text input, use \`evo-input\`.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/?path=/story/form-input-evo-textarea)
- [Storybook Docs](https://ebay.github.io/evo-web/?path=/docs/form-input-evo-textarea)
- [Code Examples](https://github.com/eBay/evo-web/tree/master/packages/evo-marko/src/tags/evo-textarea/examples)
`})))()}function ve(){return(ve=e((()=>{le(),oe[2]=a})))()}function p(){return(p=e((()=>{he()})))()}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{s(),ve(),p(),m=`<!><!><!>`,h=i(19,e=>u(e.a,`disabled`,e._.h),0,`ib1`),g=d(`ib2`,e=>a(e,`a`)),_=e=>{h(e),v(e),y(e),x(e),S(e),C(e),g(e)},v=i(20,e=>u(e.a,`aria-invalid`,e._.l&&`true`),0,`ib3`),y=i(21,e=>u(e.a,`readonly`,e._.n),0,`ib4`),b=d(`ib5`,e=>ee(e,`a`)),x=i(22,e=>{ce(e,`a`,e._.p,{value:1,valueChange:1,id:1,class:1,disabled:1,"aria-invalid":1,readonly:1}),b(e)},0,`ib6`),S=i(23,e=>u(e.a,`id`,e._.q),0,`ib7`),C=i(24,e=>ie(e,`a`,e._.r,W(e)),0,`ib8`),w=n(`ib9`,`<textarea class=textbox__control></textarea>`,` `,_),T=l(16,r(S)),E=se(17,r(C)),D=c(5,e=>E(e,e.d,e.e)),O=l(3,D),k=l(4,D),A=te(0,w),j=c(14,e=>A(e,e.i?`div`:`span`,t=>({style:e.m,class:[`textbox`,e.h&&`textbox--disabled`,e.l&&`textbox--invalid`,e.n&&`textbox--readonly`,e.k===`large`&&`textbox--large`,e.i&&`textbox--fluid`,e.g]})),6),M=l(6,j),N=r(h),P=l(7,e=>{j(e),N(e)}),F=l(8,j),I=l(10,j),L=r(v),R=l(11,e=>{j(e),L(e)}),z=l(12,j),B=r(y),V=l(13,e=>{j(e),B(e)}),H=(e,t)=>{U(e,(({class:e,disabled:t,fluid:n,id:r,inputSize:ee,invalid:te,readonly:i,style:ne,...a})=>a)(t)),O(e,t.value),k(e,t.valueChange),M(e,t.class),P(e,t.disabled),F(e,t.fluid),T(e,t.id||ne(e,`Jq`)),I(e,t.inputSize),R(e,t.invalid),z(e,t.style),V(e,t.readonly)},U=l(15,r(x)),W=e=>t=>E(e._,t),o.ib0=W,G=f(`ib`,m,`b%c`,0,H)})))()}var q,ye,be,xe;function Se(){return(Se=e((()=>{K(),s(),q=(e=>`<!>${e}<!>`)(m),ye=(e=>`b/${e}&b`)(`b%c`),be=(e,t)=>H(e.a,t),xe=f(`$Ez48nq`,q,ye,0,be)})))()}var Ce;function we(){return(we=e((()=>{Ce=`<evo-textarea ...input/>
`})))()}function Te(e){de(e.c),me(e.c,{onClick:Z(e),content:Oe(e)}),Y(e,``)}var Ee,De,Oe,J,Y,ke,X,Z,Ae;function je(){return(je=e((()=>{K(),s(),fe(),Ee=((e,t)=>`<!>${e}<pre> </pre>${t}<!>`)(m,pe),De=((e,t)=>`b/${e}&D l/${t}&b`)(`b%c`,ue),Oe=n(`Q2$pijT`,`Clear`),J=c(6,e=>H(e.a,{...e.e,value:e.f,valueChange:X(e)})),Y=re(5,e=>{ae(e.b,e.f),J(e)}),ke=l(4,J),X=e=>t=>Y(e,t),Z=e=>function(){Y(e,``)},o.SAFHXkk=X,o.Tv_6cXv=Z,Ae=f(`zfvtX54`,Ee,De,Te,ke)})))()}var Me;function Ne(){return(Ne=e((()=>{Me=`<let/value="">
<evo-textarea ...input value:=value/>

<pre>\${value}</pre>

<evo-button onClick() {
  value = "";
}>
  Clear
</evo-button>
`})))()}var Pe,Q,$,Fe;function Ie(){return(Ie=e((()=>{_e(),K(),Se(),we(),je(),Ne(),Pe={title:`form input/evo-textarea`,component:G,parameters:{docs:{description:{component:ge}}},argTypes:{value:{controllable:!0,type:`string`,control:`text`,description:`The value of the textarea`},inputSize:{type:`string`,options:[`regular (default)`,`large`],control:`inline-radio`,description:`If large, renders larger sized textarea.`},fluid:{type:`boolean`,control:`boolean`,description:`Textarea fills 100% of its container width.`},invalid:{type:`boolean`,control:`boolean`,description:`Indicates a field-level error with red border`},"<textarea> attributes":{description:"All attributes and event handlers from [the native HTML `<textarea>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea) will be passed through, and its Marko [change handlers](https://markojs.com/docs/reference/native-tag#textarea-valuechange)"}}},Q=t(xe,Ce),$=t(Ae,Me),Fe=[`Default`,`Controlled`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultCode)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ControlledTemplate, ControlledCode)`,...$.parameters?.docs?.source}}}})))()}Ie();export{$ as Controlled,Q as Default,Fe as __namedExportsOrder,Pe as default};
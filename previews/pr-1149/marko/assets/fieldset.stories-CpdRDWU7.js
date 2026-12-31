import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./utils-lkvhDUm_.js";import{A as n,O as r,U as i,i as ee,it as a,k as o,n as s,t as te,ut as ne}from"./dom-DnJiR-I2.js";import{a as re,i as ie,n as ae,r as oe,s as se,t as ce}from"./evo-checkbox-BB3RYZeA.js";import{a as c,c as l,d as u,f as d,i as f,l as p,m,n as h,o as g,r as _,s as v,t as y,u as b}from"./evo-field-CDjU3rqA.js";import{a as x,c as S,i as C,n as w,o as T,r as E,s as le,t as D}from"./evo-fieldset-CqTvdM8u.js";import{a as ue,i as de,n as fe,r as pe,s as me,t as he}from"./evo-radio-BplrAN69.js";var O;function k(){return(k=e((()=>{O=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-fieldset
    </span>
</h1>

Groups related controls under a \`<legend>\`, with an optional description, which describes the group.

\`\`\`marko
<evo-fieldset>
  <@legend>Account type</@legend>
  <@description>You can change this later.</@description>
  <evo-field|{ control }| layout="block">
    <@label position="end">Personal account</@label>
    <evo-radio ...control name="account"/>
  </evo-field>
</evo-fieldset>
\`\`\`
`})))()}function ge(e){C(e.a,s({content:z(e)})),D(e.a,H(e))}var A,j,M,N,P,F,I,L,R,_e,z,B,V,H,U,W;function G(){return(G=e((()=>{ee(),se(),m(),S(),A=x,j=(e=>`/${e}&`)(T),M=a(4,e=>{let t={...e.d,value:e._.c,name:`checkbox-group`,checked:e._.c===1};ae(e.a,t.class),oe(e.a,t.size),ce(e.a,(({class:e,size:t,...n})=>n)(t))}),N=r(3,M),P=o(3,M),F=(e,t)=>P(e,t[0].control),I=n(`USR2jPi`,ie,(e=>`/${e}&`)(re),N,F),L=n(`zibkj9i`,`Option <!>`,`b%`,r(3,e=>ne(e.a,e._.c))),R=e=>{b(e.a),v(e.a,s({position:`end`,content:L(e)})),y(e.a,I(e)),c(e.a),g(e.a),h(e.a),_(e.a),l(e.a),p(e.a),f(e.a,{})},_e=o(2),z=n(`D1oSL0F`,`Choose an Option`),B=i(0,(e=>`<!>${e}<!>`)(u),(e=>`b/${e}&b`)(d),R,_e),V=e=>B(e,[[1,2,3]]),H=n(`mLp$efE`,`<!><!><!>`,`b%`,V),U=o(2,e=>{w(e.a,e.c.description),E(e.a,(({content:e,description:t,legend:n,...r})=>r)(e.c))}),W=te(`VNMj2Bb`,A,j,ge,U)})))()}var K;function q(){return(q=e((()=>{K=`import type { Input as FieldsetInput } from "../index.marko";
export interface Input extends FieldsetInput {}

<evo-fieldset ...input>
  <@legend>Choose an Option</@legend>
  <for|n| of=[1, 2, 3]>
    <evo-field|{ control }|>
      <evo-checkbox ...control value=n name="checkbox-group" checked=n === 1/>
      <@label position="end">Option \${n}</@label>
    </evo-field>
  </for>
</evo-fieldset>
`})))()}function ve(e){C(e.a,s({content:Oe(e)})),w(e.a,s({content:De(e)})),D(e.a,X(e))}var J,ye,Y,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,X,je,Me;function Ne(){return(Ne=e((()=>{ee(),me(),m(),S(),J=x,ye=(e=>`/${e}&`)(T),Y=a(4,e=>{let t={...e.d,name:`account`,value:e._.c.toLowerCase()};fe(e.a,t.class),pe(e.a,t.size),he(e.a,(({class:e,size:t,...n})=>n)(t))}),be=r(3,Y),xe=o(3,Y),Se=(e,t)=>xe(e,t[0].control),Ce=n(`VUC0VOD`,de,(e=>`/${e}&`)(ue),be,Se),we=n(`StEePfh`,`<!> account`,`%`,r(3,e=>ne(e.a,e._.c))),Te=e=>{b(e.a),v(e.a,s({position:`end`,content:we(e)})),y(e.a,Ce(e)),l(e.a,`block`),c(e.a),g(e.a),h(e.a),_(e.a),p(e.a),f(e.a,{})},Ee=o(2),De=n(`vWjri4s`,`You can change this later.`),Oe=n(`gulw8IS`,`Account type`),ke=i(0,(e=>`<!>${e}<!>`)(u),(e=>`b/${e}&b`)(d),Te,Ee),Ae=e=>ke(e,[[`Personal`,`Business`]]),X=n(`YYl2JrG`,`<!><!><!>`,`b%`,Ae),je=(e,t)=>E(e.a,(({content:e,description:t,legend:n,...r})=>r)(t)),Me=te(`Y$t7nId`,J,ye,ve,je)})))()}var Pe;function Fe(){return(Fe=e((()=>{Pe=`import type { Input as FieldsetInput } from "../index.marko";
export interface Input extends FieldsetInput {}

<evo-fieldset ...input>
  <@legend>Account type</@legend>
  <@description>You can change this later.</@description>
  <for|option| of=["Personal", "Business"]>
    <evo-field|{ control }| layout="block">
      <evo-radio ...control name="account" value=option.toLowerCase()/>
      <@label position="end">\${option} account</@label>
    </evo-field>
  </for>
</evo-fieldset>
`})))()}var Ie,Z,Q,Le;function $(){return($=e((()=>{k(),S(),G(),q(),Ne(),Fe(),Ie={title:`form input/evo-fieldset`,component:le,parameters:{docs:{description:{component:O}}},argTypes:{legend:{name:`@legend`,control:!1,description:"The group's `<legend>`, which names it. Omit it only when the controls' own labels make the group clear."},description:{name:`@description`,control:!1,description:"Supporting or error text below the group. `a11yErrorText` makes it an error and names its icon."}}},Z=t(W,K),Q=t(Me,Pe),Le=[`Default`,`WithDescription`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(WithDescriptionTemplate, WithDescriptionCode)`,...Q.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as WithDescription,Le as __namedExportsOrder,Ie as default};
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{U as n,V as r,Z as ee,at as te,et as ne,i,it as a,k as o,s as re,t as s,tt as ie,ut as c}from"./dom-x9nW9diy.js";import{a as l,i as u,n as d,o as ae,r as f,s as p,t as m}from"./evo-checkbox-ChxzFvzG.js";var oe;function se(){return(se=e((()=>{oe=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
    <span>
        evo-checkbox
    </span>
    <span style="font-weight: normal; font-size: medium; margin-bottom: -15px;">
        DS v1.2.0
    </span>
</h1>

Displays an accessible checkbox component. Uses \`<input/>\` under the hood but displays a custom SVG icon.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/form-input-evo-checkbox)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/form-input-evo-checkbox)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-checkbox/examples)
`})))()}function ce(e){C(e,[!1,!1,!1])}var le,ue,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),p(),le=`<div> </div><fieldset><legend>Choose an Option</legend><!></fieldset>`,ue=`D lDb%l`,h=a(11,e=>{let t={...e._.d,checked:e.i,checkedChange:T(e),id:e.k,value:e.M,name:`checkbox-group`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))},2),g=r(1,h,5),_=o(10,e=>{re(e.b,`for`,e.k),h(e)}),v=e=>{g._(e),x._(e),d(e.a,`field__control`),c(e.c,e.M+1),_(e,ee(e))},y=ie(8,h),b=a(5,e=>y(e,e.e,E(e))),x=r(1,b,6),S=n(1,(e=>`<span class=field>${e}<label class="field__label field__label--end">Option <!></label></span>`)(u),(e=>`D/${e}& Db%m`)(l),v,o(4,b)),C=ne(4,e=>{c(e.a,e.e.toString()),S(e,[e.e]),x(e)}),w=o(3,g),T=e=>t=>y(e,t),E=e=>function(t){let n=[...e._.e];n[e.M]=t,C(e._,n)},te.L6QIlsJ=T,te.A7LVsqO=E,D=s(`Eb36A1l`,le,ue,ce,w)})))()}var k,A,j,M;function N(){return(N=e((()=>{p(),i(),k=u,A=(e=>`/${e}&`)(l),j=o(2,e=>{d(e.a,e.c.class),f(e.a,e.c.size),m(e.a,(({class:e,size:t,...n})=>n)(e.c))}),M=s(`OOnIzox`,k,A,0,j)})))()}function de(e){d(e.a,`field__control`)}var P,F,I,L;function R(){return(R=e((()=>{p(),i(),P=(e=>`<span class=field>${e}<label class="field__label field__label--end" for=checkbox>Option</label></span>`)(u),F=(e=>`D/${e}&l`)(l),I=o(2,e=>{let t={...e.c,id:`checkbox`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))}),L=s(`SKaBpQK`,P,F,de,I)})))()}function fe(e){d(e.a,`field__control`)}var z,B,V,H;function U(){return(U=e((()=>{p(),i(),z=(e=>`<span class=field>${e}<label class="field__label field__label--end field__label--disabled" for=checkbox>Option</label></span>`)(u),B=(e=>`D/${e}&l`)(l),V=o(2,e=>{let t={...e.c,disabled:!0,id:`checkbox`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))}),H=s(`MpuO5Wd`,z,B,fe,V)})))()}var W;function G(){return(G=e((()=>{W=`<let/checkedItems=[false, false, false]>

<div>\${checkedItems.toString()}</div>
<fieldset>
  <legend>Choose an Option</legend>
  <for|_checked, i| of=checkedItems>
    <let/checked=_checked
      valueChange(v) {
        const newItems = [...checkedItems];
        newItems[i] = v;
        checkedItems = newItems;
      }
    >
    <span class="field">
      <id/checkboxId>
      <evo-checkbox
        ...input
        checked:=checked
        class="field__control"
        id=checkboxId
        value=i
        name="checkbox-group"
      />
      <label class="field__label field__label--end" for=checkboxId>
        Option \${i + 1}
      </label>
    </span>
  </for>
</fieldset>
`})))()}var K;function q(){return(q=e((()=>{K=`<span class="field">
  <evo-checkbox ...input class="field__control" id="checkbox"/>
  <label class="field__label field__label--end" for="checkbox">Option</label>
</span>
`})))()}var pe;function me(){return(me=e((()=>{pe=`<span class="field">
  <evo-checkbox ...input disabled class="field__control" id="checkbox"/>
  <label
    class="field__label field__label--end field__label--disabled"
    for="checkbox"
  >
    Option
  </label>
</span>
`})))()}var he;function ge(){return(ge=e((()=>{he=`<evo-checkbox ...input/>
`})))()}var _e,J,Y,X,Z,Q;function $(){return($=e((()=>{se(),p(),O(),N(),R(),U(),G(),q(),me(),ge(),_e={title:`form input/evo-checkbox`,component:ae,parameters:{docs:{description:{component:oe}}},argTypes:{size:{type:`string`,options:[`small (default)`,`large`],control:`inline-radio`,description:`Sets the checkbox icon. Default is small. (Note: The dimensions of the checkbox will not change, but only the icon)`},checked:{type:`boolean`,controllable:!0,control:`boolean`,description:"The native `checked=` value of the `<input>`"},"<input> attributes":{description:"All attributes and event handlers from [the native HTML `<input>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input) will be passed through, and its Marko [change handlers](https://markojs.com/docs/reference/native-tag#input-valuechange-checkedchange-checkedvaluechange)"}}},J=t(L,K,{checked:!1}),Y=t(H,pe,{checked:!1}),X=t(D,W),Z=t(M,he),Q=[`WithLabel`,`Disabled`,`Group`,`Isolated`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`buildExtensionTemplate(WithLabelTemplate, WithLabelCode, {
  checked: false
})`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DisabledTemplate, DisabledCode, {
  checked: false
})`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`buildExtensionTemplate(GroupTemplate, GroupCode)`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(IsolatedTemplate, IsolatedTemplateCode)`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as Disabled,X as Group,Z as Isolated,J as WithLabel,Q as __namedExportsOrder,_e as default};
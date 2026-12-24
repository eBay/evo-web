import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./utils-lkvhDUm_.js";import{U as n,V as r,at as ee,et as te,i,it as a,k as o,lt as s,s as ne,t as c}from"./dom-Y_uBEq9O.js";import{a as l,i as u,n as d,o as re,r as f,s as p,t as m}from"./evo-radio-CKrK8Ge7.js";var ie;function ae(){return(ae=e((()=>{ie=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-radio
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.2.0
    </span>
</h1>

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/form-input-evo-radio)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/form-input-evo-radio)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-radio/examples)
`})))()}function oe(e){se(e,[[1,2,3]])}var h,g,_,v,y,se,b,ce;function le(){return(le=e((()=>{p(),i(),h=`<fieldset><legend>Choose an Option</legend><!></fieldset>`,g=`Db%l`,_=a(5,e=>{let t={...e._.c,id:`group-radio-${e.e}`,value:e.e,name:`radio-group`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))}),v=r(0,_,3),y=e=>{v._(e),d(e.a,`field__control`)},se=n(0,(e=>`<span class=field>${e}<label class="field__label field__label--end">Option <!></label></span>`)(u),(e=>`D/${e}& Db%m`)(l),y,o(4,e=>{ne(e.b,`for`,`group-radio-${e.e}`),s(e.c,e.e),_(e)})),b=o(2,v),ce=c(`a08wJzK`,h,g,oe,b)})))()}var x;function S(){return(S=e((()=>{x=`<fieldset>
  <legend>Choose an Option</legend>
  <for|label_num| of=[1, 2, 3]>
    <span class="field">
      <evo-radio
        ...input
        class="field__control"
        id=\`group-radio-\${label_num}\`
        value=label_num
        name="radio-group"
      />
      <label
        class="field__label field__label--end"
        for=\`group-radio-\${label_num}\`
      >
        Option \${label_num}
      </label>
    </span>
  </for>
</fieldset>
`})))()}function ue(e){d(e.a,`field__control`)}var C,w,T,E;function D(){return(D=e((()=>{p(),i(),C=(e=>`<span class=field>${e}<label for=radio class="field__label field__label--end">Option</label></span>`)(u),w=(e=>`D/${e}&l`)(l),T=o(2,e=>{let t={...e.c,value:`1`,id:`radio`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))}),E=c(`bEXGaSU`,C,w,ue,T)})))()}var O;function k(){return(k=e((()=>{O=`<span class="field">
  <evo-radio ...input value="1" class="field__control" id="radio"/>
  <label for="radio" class="field__label field__label--end">Option</label>
</span>
`})))()}function de(e){d(e.a,`field__control`)}var A,j,M,N;function P(){return(P=e((()=>{p(),i(),A=(e=>`<span class=field>${e}<label for=radio class="field__label field__label--end field__label--disabled">Option</label></span>`)(u),j=(e=>`D/${e}&l`)(l),M=o(2,e=>{let t={...e.c,disabled:!0,value:`1`,id:`radio`};f(e.a,t.size),m(e.a,(({class:e,size:t,...n})=>n)(t))}),N=c(`YmVsMxX`,A,j,de,M)})))()}var F;function I(){return(I=e((()=>{F=`<span class="field">
  <evo-radio ...input disabled value="1" class="field__control" id="radio"/>
  <label
    for="radio"
    class="field__label field__label--end field__label--disabled"
  >
    Option
  </label>
</span>
`})))()}function fe(e){q(e,`A`),ge(e,J(e)),_e(e,[z]),ve(e,[z])}var L,R,z,B,V,H,U,W,G,K,pe,me,he,q,ge,_e,ve,J,ye;function be(){return(be=e((()=>{p(),i(),L=`<!><!><p>Selected item is <!></p><!><!>`,R=`b%bDb%l%c`,z=[`A`,`B`,`C`,`D`],B=a(4,e=>m(e.a,{name:`radio-group-2`,value:e.d,checkedValue:e._.d,checkedValueChange:e._.e}),2),V=r(2,B,6),H=e=>{V._(e),U._(e),d(e.a),f(e.a)},U=r(2,B,8),W=o(3,e=>{s(e.b,e.d),B(e)}),G=a(4,e=>m(e.a,{name:`radio-group-1`,value:e.d,checkedValue:e._.d,checkedValueChange:e._.e}),2),K=r(0,G,5),pe=e=>{K._(e),me._(e),d(e.a),f(e.a)},me=r(0,G,7),he=o(3,e=>{s(e.b,e.d),G(e)}),q=te(3,e=>{s(e.b,e.d),K(e),V(e)}),ge=o(4),_e=n(0,(e=>`<label>${e}<!> </label>`)(u),(e=>`D/${e}&%l`)(l),pe,he),ve=n(2,(e=>`<label>${e}<!> </label>`)(u),(e=>`D/${e}&%l`)(l),H,W),J=e=>t=>q(e,t),ee.BWlRxnP=J,ye=c(`geVG7xL`,L,R,fe)})))()}var xe;function Se(){return(Se=e((()=>{xe=`static const items = ["A", "B", "C", "D"];

<let/checked="A">

<for|item| of=items>
  <label>
    <evo-radio name="radio-group-1" value=item checkedValue:=checked/>
    \${item}\${" "}
  </label>
</for>

<p>Selected item is \${checked}</p>

<for|item| of=items>
  <label>
    <evo-radio name="radio-group-2" value=item checkedValue:=checked/>
    \${item}\${" "}
  </label>
</for>
`})))()}var Ce,Y,X,Z,Q,$,we;function Te(){return(Te=e((()=>{ae(),p(),le(),S(),D(),k(),P(),I(),be(),Se(),Ce={title:`form input/evo-radio`,component:re,parameters:{docs:{description:{component:ie}}},argTypes:{size:{options:[`regular (default)`,`large`],description:`Icon size. (Note: The dimensions of the radio will not change, but only the icon)`},"<input> attributes":{description:"All attributes and event handlers from [the native HTML `<input>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input) will be passed through, and its Marko [change handlers](https://markojs.com/docs/reference/native-tag#input-valuechange-checkedchange-checkedvaluechange)"}}},Y=t(E,O),X=t(N,F),Z=t(ce,x),Q=t(ye,xe),$={},we=[`WithLabel`,`Disabled`,`Group`,`Controlled`,`Isolated`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`buildExtensionTemplate(WithLabelTemplate, WithLabelCode)`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DisabledTemplate, DisabledCode)`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(GroupTemplate, GroupCode)`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(ControlledTemplate, ControlledCode)`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{}`,...$.parameters?.docs?.source}}}})))()}Te();export{Q as Controlled,X as Disabled,Z as Group,$ as Isolated,Y as WithLabel,we as __namedExportsOrder,Ce as default};
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./model-viewer.min-COQ20uFk.js","./rolldown-runtime-DkW27tQK.js","./preload-helper-wdlQj8DP.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as ee}from"./preload-helper-wdlQj8DP.js";import{t as n}from"./utils-CkiB0p9L.js";import{$ as r,E as i,Q as te,T as ne,c as re,ct as a,et as o,i as s,k as c,s as ie,t as l,ut as u}from"./dom-x9nW9diy.js";import{a as d,i as f,n as ae,r as oe,t as p}from"./evo-icon-attention-24-B_hxEub0.js";import{a as se,i as m,n as ce,r as le,s as ue,t as de}from"./evo-progress-spinner-DWMXBiLb.js";var h;function g(){return(g=e((()=>{h=`<h1 style='display: flex; justify-content: space-between; align-items: center;'>
    <span>
        evo-3d-viewer
    </span>
    <span style='font-weight: normal; font-size: medium; margin-bottom: -15px;'>
        DS v1.0.0
    </span>
</h1>

## evo-3d-viewer (_ALPHA_, some APIs might change)

Under the hood, this uses google model viewer. All APIs are passthough to the model viewer. To use methods on the model-viewer, you can access \`viewer\` object on the component.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/media-evo-3d-viewer)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/media-evo-3d-viewer)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-3d-viewer/examples)
`})))()}function fe(){return ee(()=>import(`./model-viewer.min-COQ20uFk.js`),__vite__mapDeps([0,1,2]),import.meta.url)}function _(){return(_=e((()=>{t()})))()}var v,y;function b(){return(b=e((()=>{v=`_player_kk101_2`,y=`_overlay_kk101_6`})))()}function x(e){P(e,`loading`)}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{_(),b(),s(),d(),ue(),S=`<div></div>`,C=r(0,2,e=>de(e.a,e._.j)),w=e=>{C._(e),le(e.a),m(e.a),ce(e.a,{})},T=r(0,1,e=>u(e.b,e._.f)),E=e=>{T._(e),ae(e.a),p(e.a,{})},D=r(0,0,e=>ie(e.a,`src`,e._.e)),O=e=>{D._(e),A._(e)},k=a(`a0`,e=>i(e,`a`)),A=r(0,0,e=>{ne(e,`a`,e._.i,{"camera-controls":1,"touch-action":1,src:1}),k(e)}),j=c(9,C),M=(e,t)=>j(e,t===void 0?`loading`:t),N=te(0,`<model-viewer camera-controls touch-action=pan-y></model-viewer>`,` `,O,(e=>`<div class="${y}">${e}<div class=three-d-player__overlay-text> </div></div>`)(oe),(e=>`D/${e}&D m`)(f),E,(e=>`<div class="${y}">${e}</div>`)(se),(e=>`D/${e}&l`)(` b`),w),P=o(10,e=>N(e,e.k===`ready`?0:e.k===`error`?1:2)),F=a(`a1`,e=>(async()=>{try{await fe(),P(e,`ready`)}catch(t){e.g?.(t),P(e,`error`)}})()),I=c(6,F),L=(e,t)=>re(e.a,[v,t]),R=(e,t)=>{z(e,(({a11yLoadingText:e,class:t,errorText:ee,onLoadError:n,src:r,...i})=>i)(t)),L(e,t.class),B(e,t.src),V(e,t.errorText),I(e,t.onLoadError),M(e,t.a11yLoadingText)},z=c(8,A),B=c(4,D),V=c(5,T),H=l(`a`,S,` b`,x,R)})))()}function pe(e){x(e.a),B(e.a,`https://ir.ebaystatic.com/cr/v/c1/ebayui/3d/v1/image.glb`),V(e.a,`An error has occurred`),M(e.a,`Loading...`),L(e.a),I(e.a),z(e.a,{alt:`3d viewer`})}var W,G,K;function q(){return(q=e((()=>{U(),s(),W=S,G=(e=>`/${e}&`)(` b`),K=l(`H5x2AkI`,W,G,pe)})))()}var J;function Y(){return(Y=e((()=>{J=`<evo-3d-viewer
  src="https://ir.ebaystatic.com/cr/v/c1/ebayui/3d/v1/image.glb"
  alt="3d viewer"
  errorText="An error has occurred"
  a11yLoadingText="Loading..."
/>
`})))()}var X,Z,Q;function $(){return($=e((()=>{g(),U(),q(),Y(),X={title:`media/evo-3d-viewer`,component:H,parameters:{docs:{description:{component:h}}},argTypes:{src:{control:`text`,description:`The asset to load`},a11yLoadingText:{type:{name:`string`,required:!0},control:{type:`text`},table:{category:`Accessibility`,defaultValue:{summary:`Loading`}},description:`Localized text for loading icon loading viewer`},errorText:{type:{name:`string`,required:!0},control:`text`,description:`Localized text to show error message`},onLoadError:{description:`Triggered when there is an error during loading`,table:{category:`Events`}}}},Z=n(K,J),Q=[`Default`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode)`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Default,Q as __namedExportsOrder,X as default};
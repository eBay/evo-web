import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{t as r}from"./classnames-DQoS6hca.js";import{i,n as a,r as o,t as s}from"./floating-label-igaeVjXn.js";import{n as c,t as l}from"./chevron-down-12-DA92gQJi.js";function u(){return(u=t((()=>{})))()}function d({borderless:e=!1,className:t,defaultValue:n,fluid:r=!1,multiple:i,onChange:a,size:o=`regular`,style:s,value:c,...u}){let d=c!==void 0,m=e=>{i?a?.(Array.from(e.currentTarget.selectedOptions,e=>e.value)):a?.(e.currentTarget.value)};return(0,p.jsxs)(`span`,{className:(0,f.default)(`select`,o===`large`&&`select--large`,r&&`select--fluid`,e&&`select--borderless`,t),style:s,children:[(0,p.jsx)(`select`,{...u,defaultValue:d?void 0:n,multiple:i,onChange:m,value:c}),(0,p.jsx)(l,{height:`8`,width:`8`})]})}var f,p;function m(){return(m=t((()=>{f=e(r(),1),c(),u(),p=n();try{d.displayName=`EvoSelect`,d.__docgenInfo={description:`Selects let users choose from a list of options using the browser's native
select control.

\`EvoSelectOption\` renders an option. Place grouped options inside
\`EvoSelectOptionGroup\`; this keeps the native \`<optgroup>\` structure without
inspecting children. \`value\` and \`onChange\` support controlled use,
while \`defaultValue\` supports uncontrolled use. For a floating label, wrap it
with its \`EvoLabel\` in \`EvoFloatingLabel\`.

## Usage

\`\`\`tsx
import {
  EvoSelect,
  EvoSelectOption,
} from "@evo-web/react/select";

<EvoSelect aria-label="Shipping method" defaultValue="standard">
  <EvoSelectOption value="standard">Standard</EvoSelectOption>
  <EvoSelectOption value="express">Express</EvoSelectOption>
</EvoSelect>
\`\`\``,displayName:`EvoSelect`,filePath:`/home/runner/work/evo-web/evo-web/packages/evo-react/src/select/select.tsx`,methods:[],props:{value:{defaultValue:null,declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:``,name:`value`,required:!1,tags:{},type:{name:`string | readonly Value[]`}},defaultValue:{defaultValue:null,declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:``,name:`defaultValue`,required:!1,tags:{},type:{name:`string | readonly Value[]`}},borderless:{defaultValue:{value:`false`},declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:`Removes the select border while retaining the native control.`,name:`borderless`,required:!1,tags:{},type:{name:`boolean`}},fluid:{defaultValue:{value:`false`},declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:`Makes the select fill its containing block.`,name:`fluid`,required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:{value:`regular`},declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:'Selects the regular or large Skin treatment. Defaults to `"regular"`.',name:`size`,required:!1,tags:{},type:{name:`enum`,raw:`SelectSize`,value:[{value:`"regular"`},{value:`"large"`}]}},multiple:{defaultValue:null,declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`},{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:`Selects one option at a time.
Allows more than one option to be selected.`,name:`multiple`,required:!1,tags:{},type:{name:`boolean`}},onChange:{defaultValue:null,declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`},{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:`Called with the selected option value.
Called with all selected option values.`,name:`onChange`,required:!1,tags:{},type:{name:`((value: Value) => void) | ((values: Value[]) => void)`}}},tags:{summary:`Native select with Skin styling.`}}}catch{}})))()}function h(e){return(0,g.jsx)(`option`,{...e})}var g;function _(){return(_=t((()=>{g=n();try{h.displayName=`EvoSelectOption`,h.__docgenInfo={description:"An option in `EvoSelect` or `EvoSelectOptionGroup`.",displayName:`EvoSelectOption`,filePath:`/home/runner/work/evo-web/evo-web/packages/evo-react/src/select/select-option.tsx`,methods:[],props:{},tags:{summary:`Native select option.`}}}catch{}})))()}function v({children:e,...t}){return(0,y.jsx)(`optgroup`,{...t,children:e})}var y;function b(){return(b=t((()=>{y=n();try{v.displayName=`EvoSelectOptionGroup`,v.__docgenInfo={description:"Groups related `EvoSelectOption` elements under a visible `label`.",displayName:`EvoSelectOptionGroup`,filePath:`/home/runner/work/evo-web/evo-web/packages/evo-react/src/select/select-option-group.tsx`,methods:[],props:{label:{defaultValue:null,declarations:[{fileName:`evo-react/src/select/types.ts`,name:`TypeLiteral`}],description:`Names this group of related options.`,name:`label`,required:!0,tags:{},type:{name:`string`}}},tags:{summary:`Native select option group.`}}}catch{}})))()}var x,S,C,w,T;function E(){return(E=t((()=>{a(),i(),m(),_(),b(),x=n(),S={title:`Form Input/EvoSelect`,component:d,subcomponents:{EvoSelectOption:h,EvoSelectOptionGroup:v},argTypes:{size:{control:`select`,options:[`regular`,`large`]},borderless:{control:`boolean`},fluid:{control:`boolean`},onChange:{action:`onChange`,table:{category:`Events`}}},args:{"aria-label":`Shipping method`,name:`shipping-method`,size:`regular`}},C={render:e=>(0,x.jsxs)(d,{...e,children:[(0,x.jsx)(h,{value:``,children:`Choose a shipping method`}),(0,x.jsx)(h,{value:`standard`,children:`Standard shipping`}),(0,x.jsx)(h,{value:`express`,children:`Express shipping`})]})},w={render:e=>(0,x.jsxs)(s,{children:[(0,x.jsx)(o,{htmlFor:`grouped-shipping`,children:`Shipping method`}),(0,x.jsxs)(d,{...e,id:`grouped-shipping`,children:[(0,x.jsx)(h,{value:``}),(0,x.jsxs)(v,{label:`Domestic`,children:[(0,x.jsx)(h,{value:`standard`,children:`Standard shipping`}),(0,x.jsx)(h,{value:`express`,children:`Express shipping`})]}),(0,x.jsx)(v,{label:`International`,children:(0,x.jsx)(h,{value:`global`,children:`Global shipping`})})]})]})},T=[`Default`,`WithGroups`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <EvoSelect {...args}>
      <EvoSelectOption value="">Choose a shipping method</EvoSelectOption>
      <EvoSelectOption value="standard">Standard shipping</EvoSelectOption>
      <EvoSelectOption value="express">Express shipping</EvoSelectOption>
    </EvoSelect>
}`,...C.parameters?.docs?.source},description:{story:`A native select exposes its options to keyboard and assistive technology.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <EvoFloatingLabel>
      <EvoLabel htmlFor="grouped-shipping">Shipping method</EvoLabel>
      <EvoSelect {...args} id="grouped-shipping">
        <EvoSelectOption value="" />
        <EvoSelectOptionGroup label="Domestic">
          <EvoSelectOption value="standard">Standard shipping</EvoSelectOption>
          <EvoSelectOption value="express">Express shipping</EvoSelectOption>
        </EvoSelectOptionGroup>
        <EvoSelectOptionGroup label="International">
          <EvoSelectOption value="global">Global shipping</EvoSelectOption>
        </EvoSelectOptionGroup>
      </EvoSelect>
    </EvoFloatingLabel>
}`,...w.parameters?.docs?.source},description:{story:`Explicit option groups preserve native optgroup markup.`,...w.parameters?.docs?.description}}}})))()}E();export{C as Default,w as WithGroups,T as __namedExportsOrder,S as default};
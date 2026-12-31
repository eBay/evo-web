import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{t as r}from"./classnames-DQoS6hca.js";import{r as i,t as a}from"./context-34oU3pWN.js";import{n as o,t as s}from"./input-CqvCIrUC.js";import{t as c}from"./field-CLN3oJKI.js";import{n as l,t as u}from"./checkbox-TIyn9-Jx.js";import{i as d,n as f,r as p,t as m}from"./floating-label-igaeVjXn.js";function h({layout:e=`inline`,className:t,children:n,...r}){let i=(0,g.default)(`field`,t);return e===`block`?(0,_.jsx)(`div`,{...r,className:i,children:(0,_.jsx)(a,{value:`block`,children:n})}):(0,_.jsx)(`span`,{...r,className:i,children:n})}var g,_;function v(){return(v=t((()=>{g=e(r(),1),i(),c(),_=n();try{h.displayName=`EvoField`,h.__docgenInfo={description:`Fields arrange a form control with its label, supporting text, and optional
related controls.

\`EvoField\` supplies layout only. Connect \`EvoLabel\` with the control's \`id\`
through \`htmlFor\`, and connect \`EvoFieldDescription\` through the control's
\`aria-describedby\`. Use a \`<fieldset>\` and \`<legend>\` for related controls.

## Usage

\`\`\`tsx
import { EvoField, EvoFieldDescription, EvoLabel } from "@evo-web/react/field";
import { EvoInput } from "@evo-web/react/input";

<EvoField layout="block">
  <EvoLabel htmlFor="listing-title" stacked required>
    Listing title
  </EvoLabel>
  <EvoInput id="listing-title" required aria-describedby="title-help" />
  <EvoFieldDescription id="title-help">
    Include the item's brand and model.
  </EvoFieldDescription>
</EvoField>
\`\`\``,displayName:`EvoField`,filePath:`/home/runner/work/evo-web/evo-web/packages/evo-react/src/field/field.tsx`,methods:[],props:{layout:{defaultValue:{value:`inline`},declarations:[{fileName:`evo-react/src/field/types.ts`,name:`TypeLiteral`},{fileName:`evo-react/src/field/types.ts`,name:`TypeLiteral`}],description:"Uses the inline `<span>` field wrapper. This is the default.\nUses a block `<div>` field wrapper.",name:`layout`,required:!1,tags:{},type:{name:`enum`,raw:`"inline" | "block"`,value:[{value:`"inline"`},{value:`"block"`}]}}},tags:{summary:`Form control layout with optional label and description parts.`}}}catch{}})))()}function y({type:e,position:t=`below`,className:n,children:r,...i}){let a=(0,b.default)(`field__description`,e&&`field__description--${e}`,n);return t===`below`?(0,x.jsx)(`div`,{...i,className:a,children:r}):(0,x.jsx)(`span`,{...i,className:a,children:r})}var b,x;function S(){return(S=t((()=>{b=e(r(),1),x=n();try{y.displayName=`EvoFieldDescription`,y.__docgenInfo={description:"Adds supporting or status text to a field. Give it an `id` and reference that\nID from the control's `aria-describedby`.",displayName:`EvoFieldDescription`,filePath:`/home/runner/work/evo-web/evo-web/packages/evo-react/src/field/description.tsx`,methods:[],props:{type:{defaultValue:null,declarations:[{fileName:`evo-react/src/field/types.ts`,name:`TypeLiteral`}],description:`Sets the helper or status treatment. Omit for unmodified supporting text.`,name:`type`,required:!1,tags:{},type:{name:`enum`,raw:`FieldDescriptionType`,value:[{value:`"group"`},{value:`"default"`},{value:`"confirmation"`},{value:`"information"`},{value:`"attention"`}]}},position:{defaultValue:{value:`below`},declarations:[{fileName:`evo-react/src/field/types.ts`,name:`TypeLiteral`},{fileName:`evo-react/src/field/types.ts`,name:`TypeLiteral`}],description:"Places the description below the control in a `<div>`. This is the default.\nPlaces the description inline or above the control in a `<span>`.",name:`position`,required:!1,tags:{},type:{name:`enum`,raw:`"inline" | "below" | "above"`,value:[{value:`"inline"`},{value:`"below"`},{value:`"above"`}]}}},tags:{summary:`Field description or status text.`}}}catch{}})))()}var C,w,T,E,D,O,k;function A(){return(A=t((()=>{l(),o(),S(),v(),f(),d(),C=n(),w={title:`Form Input/EvoField`,component:h,subcomponents:{EvoLabel:p,EvoFieldDescription:y,EvoFloatingLabel:m},argTypes:{layout:{control:`select`,options:[`inline`,`block`]}},args:{layout:`inline`}},T={render:e=>(0,C.jsxs)(h,{...e,children:[(0,C.jsx)(p,{htmlFor:`buyer-email`,children:`Email address`}),(0,C.jsx)(s,{id:`buyer-email`,type:`email`,autoComplete:`email`})]})},E={args:{layout:`block`},render:e=>(0,C.jsxs)(h,{...e,children:[(0,C.jsx)(p,{htmlFor:`listing-title`,stacked:!0,required:!0,children:`Listing title`}),(0,C.jsx)(s,{id:`listing-title`,required:!0,"aria-describedby":`listing-title-help`,placeholder:`Brand, model, and item type`}),(0,C.jsx)(y,{id:`listing-title-help`,children:`Include the brand and model so buyers can find your listing.`})]})},D={render:e=>(0,C.jsxs)(h,{...e,children:[(0,C.jsx)(u,{id:`watch-search`,name:`watch-search`}),(0,C.jsx)(p,{htmlFor:`watch-search`,position:`end`,children:`Save this search`})]})},O={args:{layout:`block`},render:e=>(0,C.jsxs)(h,{...e,children:[(0,C.jsxs)(m,{children:[(0,C.jsx)(p,{htmlFor:`floating-email`,children:`Email address`}),(0,C.jsx)(s,{id:`floating-email`,type:`email`,autoComplete:`email`,"aria-describedby":`floating-email-help`})]}),(0,C.jsx)(y,{id:`floating-email-help`,children:`Your receipt is sent here.`})]})},k=[`Default`,`WithDescription`,`LabelAtEnd`,`FloatingLabel`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <EvoField {...args}>
      <EvoLabel htmlFor="buyer-email">Email address</EvoLabel>
      <EvoInput id="buyer-email" type="email" autoComplete="email" />
    </EvoField>
}`,...T.parameters?.docs?.source},description:{story:"An inline label names its control through matching `htmlFor` and `id`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    layout: "block"
  },
  render: args => <EvoField {...args}>
      <EvoLabel htmlFor="listing-title" stacked required>
        Listing title
      </EvoLabel>
      <EvoInput id="listing-title" required aria-describedby="listing-title-help" placeholder="Brand, model, and item type" />
      <EvoFieldDescription id="listing-title-help">
        Include the brand and model so buyers can find your listing.
      </EvoFieldDescription>
    </EvoField>
}`,...E.parameters?.docs?.source},description:{story:`A block layout stacks the label and connects supporting text to the input.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <EvoField {...args}>
      <EvoCheckbox id="watch-search" name="watch-search" />
      <EvoLabel htmlFor="watch-search" position="end">
        Save this search
      </EvoLabel>
    </EvoField>
}`,...D.parameters?.docs?.source},description:{story:`The label may follow a checkbox while remaining connected to its native input.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    layout: "block"
  },
  render: args => <EvoField {...args}>
      <EvoFloatingLabel>
        <EvoLabel htmlFor="floating-email">Email address</EvoLabel>
        <EvoInput id="floating-email" type="email" autoComplete="email" aria-describedby="floating-email-help" />
      </EvoFloatingLabel>
      <EvoFieldDescription id="floating-email-help">
        Your receipt is sent here.
      </EvoFieldDescription>
    </EvoField>
}`,...O.parameters?.docs?.source},description:{story:"`EvoFloatingLabel` puts the label inside its control, raised once the\ncontrol has focus or a value. The label takes `disabled` and `invalid` from\nthe control.",...O.parameters?.docs?.description}}}})))()}A();export{T as Default,O as FloatingLabel,D as LabelAtEnd,E as WithDescription,k as __namedExportsOrder,w as default};
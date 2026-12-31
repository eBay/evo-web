import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-Bqic0Zac.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./button-Ds9WcOrE.js";import{i as a,n as o,r as s,t as c}from"./combobox-option-Bg86IZ8m.js";import{i as l,n as u,r as d,t as f}from"./floating-label-igaeVjXn.js";import{n as p,t as m}from"./clear-16-rdffUEVH.js";var h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{h=t(),r(),u(),l(),p(),a(),o(),g=n(),{useArgs:_}=__STORYBOOK_MODULE_PREVIEW_API__,v={title:`Form Input/EvoCombobox`,component:s,subcomponents:{EvoComboboxOption:c},argTypes:{filterMethod:{control:`select`,options:[`auto`,`manual`,`none`],table:{defaultValue:{summary:`auto`}}},listSelection:{control:`select`,options:[`automatic`,`manual`],table:{defaultValue:{summary:`automatic`}}},inputSize:{control:`select`,options:[`regular`,`large`],table:{defaultValue:{summary:`regular`}}},detachPopover:{control:`boolean`,table:{defaultValue:{summary:`false`}}},borderless:{control:`boolean`,table:{defaultValue:{summary:`false`}}},defaultOpen:{control:`boolean`,table:{defaultValue:{summary:`false`}}},disabled:{control:`boolean`},fluid:{control:`boolean`,table:{defaultValue:{summary:`false`}}},open:{control:`boolean`},postfix:{control:!1},onValueChange:{action:`valueChange`,table:{category:`Events`}},onOpenChange:{action:`openChange`,table:{category:`Events`}}},args:{"aria-label":`Advertising campaign`,filterMethod:`auto`,listSelection:`automatic`,placeholder:`Choose a campaign`}},y={render:e=>(0,g.jsxs)(s,{...e,children:[(0,g.jsx)(c,{text:`Back-to-school promotion`}),(0,g.jsx)(c,{text:`Fourth of July sale (paused)`}),(0,g.jsx)(c,{text:`Store subscriber coupon`})]})},b={args:{"aria-label":void 0},render:e=>(0,g.jsxs)(f,{children:[(0,g.jsx)(d,{htmlFor:`floating-campaign`,children:`Advertising campaign`}),(0,g.jsxs)(s,{...e,id:`floating-campaign`,children:[(0,g.jsx)(c,{text:`Back-to-school promotion`}),(0,g.jsx)(c,{text:`Fourth of July sale (paused)`}),(0,g.jsx)(c,{text:`Store subscriber coupon`})]})]})},x={args:{value:`Back-to-school promotion`},render:()=>{let[e,t]=_(),n=e=>t({value:e}),r=t=>{e.onValueChange?.(t),n(t)};return(0,g.jsxs)(`div`,{style:{alignItems:`flex-start`,display:`flex`,flexDirection:`column`,gap:16},children:[(0,g.jsxs)(s,{...e,onValueChange:r,children:[(0,g.jsx)(c,{text:`Back-to-school promotion`}),(0,g.jsx)(c,{text:`Fourth of July sale (paused)`}),(0,g.jsx)(c,{text:`Store subscriber coupon`})]}),(0,g.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:8},children:[(0,g.jsx)(i,{type:`button`,onClick:()=>n(`Back-to-school promotion`),children:`Select back-to-school promotion`}),(0,g.jsx)(i,{type:`button`,onClick:()=>n(`Store subscriber coupon`),children:`Select store subscriber coupon`}),(0,g.jsx)(i,{type:`button`,onClick:()=>n(``),children:`Clear campaign`})]})]})}},S={render:e=>{let[t,n]=(0,h.useState)(``),r=[{text:`New York`,aliases:[`nyc`]},{text:`London`,aliases:[`ldn`]},{text:`Tokyo`,aliases:[`tyo`]}],i=t.trim().toLowerCase(),a=r.filter(({text:e,aliases:t})=>!i||[e,...t].some(e=>e.toLowerCase().includes(i)));return(0,g.jsx)(s,{...e,"aria-label":`Item location`,placeholder:`Search cities`,filterMethod:`manual`,value:t,onValueChange:n,children:a.map(({text:e})=>(0,g.jsx)(c,{text:e},e))})}},C={render:e=>{let[t,n]=(0,h.useState)(`Back-to-school promotion`);return(0,g.jsxs)(s,{...e,value:t,onValueChange:n,postfix:{icon:(0,g.jsx)(m,{}),buttonProps:{a11yText:`Clear campaign`,onClick:()=>n(``)}},children:[(0,g.jsx)(c,{text:`Back-to-school promotion`}),(0,g.jsx)(c,{text:`Fourth of July sale (paused)`}),(0,g.jsx)(c,{text:`Store subscriber coupon`})]})}},w=[`Default`,`FloatingLabel`,`Controlled`,`ManualFiltering`,`Postfix`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <EvoCombobox {...args}>
      <EvoComboboxOption text="Back-to-school promotion" />
      <EvoComboboxOption text="Fourth of July sale (paused)" />
      <EvoComboboxOption text="Store subscriber coupon" />
    </EvoCombobox>
}`,...y.parameters?.docs?.source},description:{story:`Filters options automatically as the input value changes.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": undefined
  },
  render: args => <EvoFloatingLabel>
      <EvoLabel htmlFor="floating-campaign">Advertising campaign</EvoLabel>
      <EvoCombobox {...args} id="floating-campaign">
        <EvoComboboxOption text="Back-to-school promotion" />
        <EvoComboboxOption text="Fourth of July sale (paused)" />
        <EvoComboboxOption text="Store subscriber coupon" />
      </EvoCombobox>
    </EvoFloatingLabel>
}`,...b.parameters?.docs?.source},description:{story:"`EvoFloatingLabel` puts the label inside the combobox's input.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    value: "Back-to-school promotion"
  },
  render: () => {
    const [args, updateArgs] = useArgs<StoryArgs>();
    const setValue = (value: string) => updateArgs({
      value
    });
    const handleValueChange = (nextValue: string) => {
      args.onValueChange?.(nextValue);
      setValue(nextValue);
    };
    return <div style={{
      alignItems: "flex-start",
      display: "flex",
      flexDirection: "column",
      gap: 16
    }}>
        <EvoCombobox {...args} onValueChange={handleValueChange}>
          <EvoComboboxOption text="Back-to-school promotion" />
          <EvoComboboxOption text="Fourth of July sale (paused)" />
          <EvoComboboxOption text="Store subscriber coupon" />
        </EvoCombobox>
        <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8
      }}>
          <EvoButton type="button" onClick={() => setValue("Back-to-school promotion")}>
            Select back-to-school promotion
          </EvoButton>
          <EvoButton type="button" onClick={() => setValue("Store subscriber coupon")}>
            Select store subscriber coupon
          </EvoButton>
          <EvoButton type="button" onClick={() => setValue("")}>
            Clear campaign
          </EvoButton>
        </div>
      </div>;
  }
}`,...x.parameters?.docs?.source},description:{story:`Synchronizes the input value with externally controlled state.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState("");
    const options = [{
      text: "New York",
      aliases: ["nyc"]
    }, {
      text: "London",
      aliases: ["ldn"]
    }, {
      text: "Tokyo",
      aliases: ["tyo"]
    }];
    const query = value.trim().toLowerCase();
    const visibleOptions = options.filter(({
      text,
      aliases
    }) => !query || [text, ...aliases].some(term => term.toLowerCase().includes(query)));
    return <EvoCombobox {...args} aria-label="Item location" placeholder="Search cities" filterMethod="manual" value={value} onValueChange={setValue}>
        {visibleOptions.map(({
        text
      }) => <EvoComboboxOption key={text} text={text} />)}
      </EvoCombobox>;
  }
}`,...S.parameters?.docs?.source},description:{story:`Delegates option filtering to the application while retaining listbox interaction.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState("Back-to-school promotion");
    return <EvoCombobox {...args} value={value} onValueChange={setValue} postfix={{
      icon: <EvoIconClear16 />,
      buttonProps: {
        a11yText: "Clear campaign",
        onClick: () => setValue("")
      }
    }}>
        <EvoComboboxOption text="Back-to-school promotion" />
        <EvoComboboxOption text="Fourth of July sale (paused)" />
        <EvoComboboxOption text="Store subscriber coupon" />
      </EvoCombobox>;
  }
}`,...C.parameters?.docs?.source},description:{story:`Adds an actionable postfix that clears the current input value.`,...C.parameters?.docs?.description}}}})))()}T();export{x as Controlled,y as Default,b as FloatingLabel,S as ManualFiltering,C as Postfix,w as __namedExportsOrder,v as default};
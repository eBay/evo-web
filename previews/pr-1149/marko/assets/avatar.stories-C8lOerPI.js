import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./utils-CkiB0p9L.js";import{$ as n,E as r,L as i,Q as a,c as o,ct as s,et as c,i as l,it as u,k as d,n as f,rt as ee,s as te,t as p,ut as ne,w as re}from"./dom-x9nW9diy.js";import{a as ie,i as ae,n as oe,r as se,t as ce}from"./evo-icon-DKfftrHv.js";function le(e,t){if(t)return t;let n=0,r,i;if(e&&e.length>0)for(i=0;i<e.length;i++)r=e.charCodeAt(i),n=(n<<5)-n+r,n|=0;let a=m.length,o=Math.abs(n)%a;return m[o]}var m;function h(){return(h=e((()=>{m=[`teal`,`light-teal`,`green`,`lime`,`yellow`,`orange`,`magenta`,`pink`]})))()}function ue(e){oe(e.a)}var g,_,v;function y(){return(y=e((()=>{ie(),g=se,_=(e=>`/${e}&`)(ae),v=(e,t)=>ce(e.a,{...t,_name:`avatar-signed-out`,_type:`icon`,_symbol:`<symbol viewbox="0 0 40 40" id=icon-avatar-signed-out><circle cx=20 cy=20 r=20 fill="var(--color-background-secondary, #F7F7F7)"></circle><circle cx=20 cy=17.5 r=8.333 fill="var(--color-foreground-secondary, #707070)"></circle><path d="M7.67 35.748c2-4.84 6.767-8.248 12.33-8.248s10.33 3.407 12.33 8.249A19.914 19.914 0 0 1 20 40a19.914 19.914 0 0 1-12.33-4.252Z" fill="var(--color-foreground-secondary, #707070)"></path></symbol>`})})))()}function b(){return(b=e((()=>{})))()}function x(){return(x=e((()=>{b()})))()}var S,de,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,fe,pe,me;function J(){return(J=e((()=>{h(),l(),y(),x(),S=`<div role=img></div>`,de=e=>{},C=e=>{ue(e.a),v(e.a,{})},w=i(0),T=n(0,1,e=>w(e,e._.j)),E=T,D=n(0,2,e=>ne(e.a,e._.i.charAt(0).toUpperCase())),O=D,k=s(`d0`,e=>r(e,`a`)),A=n(0,0,e=>{re(e,`a`,e._.g,{alt:1,"on-load":1}),k(e)}),j=s(`d1`,e=>ee(e.a,`load`,function(t,n){I(e._,n.naturalWidth/n.naturalHeight),e._.h&&e._.h(t,n)})),M=e=>{A._(e),j(e)},N=(e,t)=>te(e.a,`aria-label`,t===void 0?`avatar`:t),P=u(17,e=>o(e.a,[`avatar`,e.q===`fit`&&`avatar--fit`,e.d,e.e&&`avatar--${e.e}`,e.i&&!e.g&&`avatar--${le(e.i,e.f)}`]),5),F=d(16,P),I=c(15,e=>F(e,e.p&&(e.p<3/4||e.p>4/3)?`fit`:`cover`)),L=I,R=d(3,P),z=d(4,P),B=d(5,P),V=a(0,`<img alt>`,` `,M,`<!><!><!>`,`b%`,E,` `,` `,O,g,(e=>`/${e}&`)(_),C),H=u(10,e=>V(e,e.g?0:e.j?1:e.i?2:3),2),U=d(6,e=>{pe(e,e.g?.onLoad),P(e),H(e),A(e)}),W=d(8,e=>{P(e),H(e),D(e)}),G=s(`d2`,e=>r(e,`a`)),K=d(13,e=>{re(e,`a`,e.n,{"aria-label":1,role:1,class:1}),G(e)}),q=d(9,e=>{H(e),T(e)}),fe=(e,t)=>{K(e,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(t)),R(e,t.class),z(e,t.size),B(e,t.color),U(e,t.image),W(e,t.username),q(e,t.content),L(e,t.knownAspectRatio),N(e,t.a11yText)},pe=d(7),me=p(`d`,S,` b`,de,fe)})))()}var he;function ge(){return(ge=e((()=>{he=`<h1 style="display: flex; justify-content: space-between; align-items: center;">
    <span>
        evo-avatar
    </span>
    <span style="font-weight: normal; font-size: medium; margin-bottom: -15px;">
        DS v1.2.0
    </span>
</h1>

Avatar is a users badge which shows their current state, either signed out or signed in. It can take different colors or a profile pic.

## Examples and Documentation

- [Storybook](https://ebay.github.io/evo-web/ebayui-core/?path=/story/graphics-icons-evo-avatar)
- [Storybook Docs](https://ebay.github.io/evo-web/ebayui-core/?path=/docs/graphics-icons-evo-avatar)
- [Code Examples](https://github.com/eBay/evo-web/tree/main/packages/ebayui-core/src/components/evo-avatar/examples)
`})))()}function _e(e){e.a,N(e.a,`Signed in as Elizabeth`),B(e.a,`teal`),W(e.a,`Elizabeth`)}var Y,ve,ye,be;function xe(){return(xe=e((()=>{J(),l(),Y=S,ve=(e=>`/${e}&`)(` b`),ye=d(2,e=>{R(e.a,e.c.class),q(e.a,e.c.content),U(e.a,e.c.image),L(e.a,e.c.knownAspectRatio),z(e.a,e.c.size),K(e.a,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(e.c))}),be=p(`vMNNVaA`,Y,ve,_e,ye)})))()}var Se;function Ce(){return(Ce=e((()=>{Se=`<evo-avatar
  ...input
  a11yText="Signed in as Elizabeth"
  color="teal"
  username="Elizabeth"
/>
`})))()}function we(e){e.a,U(e.a,f({src:`https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile.png`}))}var Te,Ee,De,Oe;function ke(){return(ke=e((()=>{J(),l(),Te=S,Ee=(e=>`/${e}&`)(` b`),De=d(2,e=>{let t={a11yText:`Signed in as Doggy`,...e.c};N(e.a,t.a11yText),R(e.a,t.class),B(e.a,t.color),q(e.a,t.content),L(e.a,t.knownAspectRatio),z(e.a,t.size),W(e.a,t.username),K(e.a,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(t))}),Oe=p(`gnuZvT6`,Te,Ee,we,De)})))()}var Ae;function je(){return(je=e((()=>{Ae=`<evo-avatar a11yText="Signed in as Doggy" ...input>
  <@image src="https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile.png"/>
</evo-avatar>
`})))()}function Me(e){e.a,U(e.a,f({src:`https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile2.png`})),e.b,U(e.b,f({src:`https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile3.png`})),e.c,U(e.c,f({src:`https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile4.png`}))}var Ne,Pe,Fe,Ie;function Le(){return(Le=e((()=>{J(),l(),Ne=((e,t,n)=>`<div>${e}</div><div>${t}</div><div>${n}</div>`)(S,S,S),Pe=((e,t,n)=>`D/${e}&lD/${t}&lD/${n}&l`)(` b`,` b`,` b`),Fe=d(4,e=>{let t={a11yText:`Signed in as Doggy`,...e.e};N(e.a,t.a11yText),R(e.a,t.class),B(e.a,t.color),q(e.a,t.content),L(e.a,t.knownAspectRatio),z(e.a,t.size),W(e.a,t.username),K(e.a,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(t));let n={a11yText:`Signed in as Doggy`,...e.e};N(e.b,n.a11yText),R(e.b,n.class),B(e.b,n.color),q(e.b,n.content),L(e.b,n.knownAspectRatio),z(e.b,n.size),W(e.b,n.username),K(e.b,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(n));let r={a11yText:`Signed in as Doggy`,...e.e};N(e.c,r.a11yText),R(e.c,r.class),B(e.c,r.color),q(e.c,r.content),L(e.c,r.knownAspectRatio),z(e.c,r.size),W(e.c,r.username),K(e.c,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(r))}),Ie=p(`Aqu94TA`,Ne,Pe,Me,Fe)})))()}var Re;function ze(){return(ze=e((()=>{Re=`<div>
  <evo-avatar a11yText="Signed in as Doggy" ...input>
    <@image src="https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile2.png"/>
  </evo-avatar>
</div>
<div>
  <evo-avatar a11yText="Signed in as Doggy" ...input>
    <@image src="https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile3.png"/>
  </evo-avatar>
</div>
<div>
  <evo-avatar a11yText="Signed in as Doggy" ...input>
    <@image src="https://ir.ebaystatic.com/cr/v/c01/skin/docs/dog_profile4.png"/>
  </evo-avatar>
</div>
`})))()}function Be(e){e.a}var Ve,He,Ue,We;function Ge(){return(Ge=e((()=>{J(),l(),Ve=S,He=(e=>`/${e}&`)(` b`),Ue=d(2,e=>{let t={a11yText:`Signed out`,...e.c};N(e.a,t.a11yText),R(e.a,t.class),B(e.a,t.color),q(e.a,t.content),U(e.a,t.image),L(e.a,t.knownAspectRatio),z(e.a,t.size),W(e.a,t.username),K(e.a,(({a11yText:e,class:t,color:n,content:r,image:i,knownAspectRatio:a,size:o,username:s,...c})=>c)(t))}),We=p(`GdmTmI_`,Ve,He,Be,Ue)})))()}var Ke;function qe(){return(qe=e((()=>{Ke=`<evo-avatar a11yText="Signed out" ...input/>
`})))()}var Je,X,Z,Q,$,Ye;function Xe(){return(Xe=e((()=>{J(),ge(),xe(),Ce(),ke(),je(),Le(),ze(),Ge(),qe(),Je={title:`graphics & icons/evo-avatar`,component:me,parameters:{docs:{description:{component:he}}},argTypes:{content:{},color:{type:`string`,options:[`teal`,`light-teal`,`green`,`lime`,`yellow`,`orange`,`magenta`,`pink`],control:`select`,description:`The color to color the background. This can be only used in the non icon/image case. This is used simply as an override to the username hash`},size:{type:`string`,options:[`32`,`40`,`48`,`56`,`64`,`96`,`128`],control:`select`,description:`The pixel size of the avatar. Can only be specific sizes`,table:{defaultValue:{summary:`48`}}},username:{type:`string`,control:`text`,description:`The username to display. If there is no body, then this will determine what the content is. If there is no username passed, then user is signed out. Based on the username, the icon will change colors and show the first letter if there is no user profile pic.`},a11yText:{type:{name:`string`,required:!0},control:`text`,description:'The label to describe the users state as well as their user name. Usually in the format of "Signed in as Bob" or "Signed out". May be set to `null` only if accessibility is provided through other means.'},knownAspectRatio:{type:`number`,control:`number`,description:`Optional, as aspect ratio will be calculated when the image loads on the client. This can be passed to help prevent a flash of incorrectly styled content before the image loads`},image:{description:"An optional image. Should be passed alongside `knownAspectRatio`, but if not aspect ratio will be automatically adjusted after the image loads.","@":{"<img> attributes":{description:"All attributes and event handlers from [the native `<img>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img) will be passed through to `<@image>`, except `alt`"}}},"<div> attributes":{description:"All attributes and event handlers from [the native HTML `<div>` tag](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) will be passed through, except `role`"}}},X=t(be,Se,{a11yText:`Profile picture - Elizabeth`,username:`Elizabeth`,color:`teal`}),Z=t(Oe,Ae,{a11yText:`Profile picture - Doggy`,username:`Doggy`}),Q=t(Ie,Re,{a11yText:`Profile picture - Doggy`,username:`Doggy`}),$=t(We,Ke,{a11yText:`Profile picture - Signed out`}),Ye=[`Default`,`WithImage`,`WithAutoPlacement`,`SignedOut`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`buildExtensionTemplate(DefaultTemplate, DefaultTemplateCode, {
  a11yText: "Profile picture - Elizabeth",
  username: "Elizabeth",
  color: "teal"
})`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`buildExtensionTemplate(imageTemplate, imageTemplateCode, {
  a11yText: "Profile picture - Doggy",
  username: "Doggy"
})`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`buildExtensionTemplate(autoImageTemplate, autoImageTemplateCode, {
  a11yText: "Profile picture - Doggy",
  username: "Doggy"
})`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`buildExtensionTemplate(signedOutTemplate, signedOutTemplateCode, {
  a11yText: "Profile picture - Signed out"
})`,...$.parameters?.docs?.source}}}})))()}Xe();export{X as Default,$ as SignedOut,Q as WithAutoPlacement,Z as WithImage,Ye as __namedExportsOrder,Je as default};
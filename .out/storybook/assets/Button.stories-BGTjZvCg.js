import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,n as r,r as i}from"./helpers-B6CfCtN-.js";var a=e((()=>{}));function o({variant:e,label:n}){return t({content:`
      <div class="component-demo">
        <button type="button" class="${r(`ant-btn`,s[e])}">
          ${i(n)}
        </button>
      </div>
    `})}var s,c,l,u,d;e((()=>{a(),n(),s={default:``,primary:`ant-btn-primary`,dashed:`ant-btn-dashed`,text:`ant-btn-text`,link:`ant-btn-link`},c={title:`Components/Button`,tags:[`autodocs`],parameters:{docs:{description:{component:`Ant Design-inspired button primitives styled with Iris Suite theme tokens.`}}},argTypes:{variant:{control:{type:`inline-radio`},options:Object.keys(s)},label:{control:{type:`text`}}}},l={args:{variant:`primary`,label:`Save changes`},render:o},u={render:()=>t({content:`
        <div class="component-demo">
          <button type="button" class="ant-btn ant-btn-primary">Primary Button</button>
          <button type="button" class="ant-btn">Default Button</button>
          <button type="button" class="ant-btn ant-btn-dashed">Dashed Button</button>
          <button type="button" class="ant-btn ant-btn-text">Text Button</button>
          <button type="button" class="ant-btn ant-btn-link">Link Button</button>
        </div>
      `})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "primary",
    label: "Save changes"
  },
  render: renderButton
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    content: \`
        <div class="component-demo">
          <button type="button" class="ant-btn ant-btn-primary">Primary Button</button>
          <button type="button" class="ant-btn">Default Button</button>
          <button type="button" class="ant-btn ant-btn-dashed">Dashed Button</button>
          <button type="button" class="ant-btn ant-btn-text">Text Button</button>
          <button type="button" class="ant-btn ant-btn-link">Link Button</button>
        </div>
      \`
  })
}`,...u.parameters?.docs?.source}}},d=[`Playground`,`AllVariants`]}))();export{u as AllVariants,l as Playground,d as __namedExportsOrder,c as default};
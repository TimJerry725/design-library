import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,n as r,r as i}from"./helpers-B6CfCtN-.js";var a=e((()=>{}));function o({kind:e,label:t,tone:n}){return e===`tag`?`<span class="${r(`ant-tag`,s[n]||``)}">${i(t)}</span>`:e===`status`?`<span class="ant-badge" style="background: ${c[n]||c.primary};">${i(t)}</span>`:`<span class="ant-badge">${i(t)}</span>`}var s,c,l,u,d,f;e((()=>{a(),n(),s={default:``,red:`ant-tag-red`,green:`ant-tag-green`,blue:`ant-tag-blue`},c={primary:`var(--iris-primary)`,success:`var(--iris-success)`,error:`var(--iris-error)`,info:`var(--iris-info)`},l={title:`Components/Badge`,tags:[`autodocs`],parameters:{docs:{description:{component:`Count badges and category tags for compact status communication.`}}},argTypes:{kind:{control:{type:`inline-radio`},options:[`count`,`status`,`tag`]},label:{control:{type:`text`}},tone:{control:{type:`select`},options:[`primary`,`success`,`error`,`info`,`default`,`red`,`green`,`blue`]}}},u={args:{kind:`status`,label:`Active`,tone:`success`},render:e=>t({content:`
        <div class="component-demo">
          ${o(e)}
        </div>
      `})},d={render:()=>t({content:`
        <div class="component-demo">
          <div style="position: relative; display: inline-block; width: 32px; height: 32px; background: var(--iris-divider); border-radius: 4px;">
            <span class="ant-badge" style="position: absolute; top: -8px; right: -12px;">5</span>
          </div>
          <span class="ant-badge" style="background: var(--iris-success);">Active</span>
          <span class="ant-badge" style="background: var(--iris-error);">12 faults</span>
          <span class="ant-tag">Standard profile</span>
          <span class="ant-tag ant-tag-red">Critical system</span>
          <span class="ant-tag ant-tag-green">Optimized layout</span>
          <span class="ant-tag ant-tag-blue">Info note</span>
        </div>
      `})},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    kind: "status",
    label: "Active",
    tone: "success"
  },
  render: args => storyShell({
    content: \`
        <div class="component-demo">
          \${renderBadge(args)}
        </div>
      \`
  })
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    content: \`
        <div class="component-demo">
          <div style="position: relative; display: inline-block; width: 32px; height: 32px; background: var(--iris-divider); border-radius: 4px;">
            <span class="ant-badge" style="position: absolute; top: -8px; right: -12px;">5</span>
          </div>
          <span class="ant-badge" style="background: var(--iris-success);">Active</span>
          <span class="ant-badge" style="background: var(--iris-error);">12 faults</span>
          <span class="ant-tag">Standard profile</span>
          <span class="ant-tag ant-tag-red">Critical system</span>
          <span class="ant-tag ant-tag-green">Optimized layout</span>
          <span class="ant-tag ant-tag-blue">Info note</span>
        </div>
      \`
  })
}`,...d.parameters?.docs?.source}}},f=[`Playground`,`CountsAndTags`]}))();export{d as CountsAndTags,u as Playground,f as __namedExportsOrder,l as default};
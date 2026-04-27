import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,n as r,r as i}from"./helpers-B6CfCtN-.js";var a=e((()=>{}));function o({status:e,title:n,message:a}){return t({content:`
      <div class="component-demo">
        <div class="${r(`ant-alert`,s[e])}">
          <div><span class="strong-text">${i(n)}:</span> ${i(a)}</div>
        </div>
      </div>
    `})}var s,c,l,u,d;e((()=>{a(),n(),s={success:`ant-alert-success`,error:`ant-alert-error`,info:`ant-alert-info`},c={title:`Components/Alert`,tags:[`autodocs`],parameters:{docs:{description:{component:`Inline alert messaging for system feedback, operational warnings, and status updates.`}}},argTypes:{status:{control:{type:`inline-radio`},options:Object.keys(s)},title:{control:{type:`text`}},message:{control:{type:`text`}}}},l={args:{status:`success`,title:`Success`,message:`Your configuration changes have been applied dynamically across the fleet.`},render:o},u={render:()=>t({content:`
        <div class="component-demo">
          <div class="ant-alert ant-alert-success">
            <div><span class="strong-text">Success:</span> Your configuration changes have been applied dynamically across the fleet.</div>
          </div>
          <div class="ant-alert ant-alert-error">
            <div><span class="strong-text">Critical error:</span> Failed to synchronize with the external energy node. Telemetry paused.</div>
          </div>
          <div class="ant-alert ant-alert-info">
            <div><span class="strong-text">Information:</span> A new firmware update (v2.14.0) is available for 12 chargers.</div>
          </div>
        </div>
      `})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    status: "success",
    title: "Success",
    message: "Your configuration changes have been applied dynamically across the fleet."
  },
  render: renderAlert
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    content: \`
        <div class="component-demo">
          <div class="ant-alert ant-alert-success">
            <div><span class="strong-text">Success:</span> Your configuration changes have been applied dynamically across the fleet.</div>
          </div>
          <div class="ant-alert ant-alert-error">
            <div><span class="strong-text">Critical error:</span> Failed to synchronize with the external energy node. Telemetry paused.</div>
          </div>
          <div class="ant-alert ant-alert-info">
            <div><span class="strong-text">Information:</span> A new firmware update (v2.14.0) is available for 12 chargers.</div>
          </div>
        </div>
      \`
  })
}`,...u.parameters?.docs?.source}}},d=[`Playground`,`AlertStack`]}))();export{u as AlertStack,l as Playground,d as __namedExportsOrder,c as default};
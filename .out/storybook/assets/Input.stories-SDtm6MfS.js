import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,r}from"./helpers-B6CfCtN-.js";var i=e((()=>{}));function a({controlType:e,placeholder:t,label:n,checked:i}){return e===`select`?`
      <select class="ant-input" style="width: 250px;">
        <option>${r(n)}</option>
        <option>Operations</option>
        <option>Analytics</option>
      </select>
    `:e===`checkbox`?`
      <label class="input-label">
        <input type="checkbox"${i?` checked`:``}>
        ${r(n)}
      </label>
    `:e===`radio`?`
      <label class="input-label">
        <input type="radio" name="storybook-radio"${i?` checked`:``}>
        ${r(n)}
      </label>
    `:`<input type="text" class="ant-input" placeholder="${r(t)}">`}var o,s,c,l;e((()=>{i(),n(),o={title:`Components/Input`,tags:[`autodocs`],parameters:{docs:{description:{component:`Form primitives for text input, selection, and choice controls.`}}},argTypes:{controlType:{control:{type:`inline-radio`},options:[`text`,`select`,`checkbox`,`radio`]},placeholder:{control:{type:`text`}},label:{control:{type:`text`}},checked:{control:{type:`boolean`}}}},s={args:{controlType:`text`,placeholder:`Filter by charger ID`,label:`Default option`,checked:!0},render:e=>t({content:`
        <div class="component-demo">
          <div class="demo-row">
            ${a(e)}
          </div>
        </div>
      `})},c={render:()=>t({content:`
        <div class="component-demo">
          <div class="demo-row">
            <input type="text" class="ant-input" placeholder="Search assets">
          </div>
          <div class="demo-row">
            <select class="ant-input" style="width: 250px;">
              <option>All sites</option>
              <option>North depot</option>
              <option>Solar field</option>
            </select>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="checkbox" checked>
              Show offline assets
            </label>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="radio" name="density" checked>
              Compact density
            </label>
          </div>
        </div>
      `})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    controlType: "text",
    placeholder: "Filter by charger ID",
    label: "Default option",
    checked: true
  },
  render: args => storyShell({
    content: \`
        <div class="component-demo">
          <div class="demo-row">
            \${renderControl(args)}
          </div>
        </div>
      \`
  })
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    content: \`
        <div class="component-demo">
          <div class="demo-row">
            <input type="text" class="ant-input" placeholder="Search assets">
          </div>
          <div class="demo-row">
            <select class="ant-input" style="width: 250px;">
              <option>All sites</option>
              <option>North depot</option>
              <option>Solar field</option>
            </select>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="checkbox" checked>
              Show offline assets
            </label>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="radio" name="density" checked>
              Compact density
            </label>
          </div>
        </div>
      \`
  })
}`,...c.parameters?.docs?.source}}},l=[`Playground`,`FieldCollection`]}))();export{c as FieldCollection,s as Playground,l as __namedExportsOrder,o as default};
import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,n as r,r as i}from"./helpers-B6CfCtN-.js";var a=e((()=>{}));function o({activeTab:e,panelCopy:n}){return t({content:`
      <div class="component-demo">
        <div class="ant-tabs">
          ${s.map(t=>`<div class="${r(`ant-tabs-tab`,t===e&&`ant-tabs-tab-active`)}">${i(t)}</div>`).join(``)}
        </div>
        <div style="padding: 24px 0; color: var(--iris-text-secondary); font-size: 14px;">
          ${i(n)}
        </div>
      </div>
    `})}var s,c,l,u,d;e((()=>{a(),n(),s=[`Dashboard`,`Analytics`,`API Integration`,`Settings`],c={title:`Components/Tabs`,tags:[`autodocs`],parameters:{docs:{description:{component:`Horizontal navigation tabs for switching views inside a module.`}}},argTypes:{activeTab:{control:{type:`select`},options:s},panelCopy:{control:{type:`text`}}}},l={args:{activeTab:`Dashboard`,panelCopy:`Content area for the active tab.`},render:o},u={render:()=>o({activeTab:`Analytics`,panelCopy:`Analytics surfaces can host KPI cards, charts, or secondary navigation under the active tab.`})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    activeTab: "Dashboard",
    panelCopy: "Content area for the active tab."
  },
  render: renderTabs
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => renderTabs({
    activeTab: "Analytics",
    panelCopy: "Analytics surfaces can host KPI cards, charts, or secondary navigation under the active tab."
  })
}`,...u.parameters?.docs?.source}}},d=[`Playground`,`ProductNavigation`]}))();export{l as Playground,u as ProductNavigation,d as __namedExportsOrder,c as default};
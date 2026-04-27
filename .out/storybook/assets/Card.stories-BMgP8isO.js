import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,r}from"./helpers-B6CfCtN-.js";var i=e((()=>{}));function a({title:e,body:n,meta:i,actionLabel:a,showAction:o}){return t({narrow:!0,content:`
      <div class="component-demo">
        <div class="ant-card">
          <div class="ant-card-head">
            <span>${r(e)}</span>
            ${o?`<a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">${r(a)}</a>`:``}
          </div>
          <div class="ant-card-body">
            <p style="margin: 0 0 16px 0;">${r(n)}</p>
            <div style="font-weight: bold; color: var(--iris-text);">${r(i)}</div>
          </div>
        </div>
      </div>
    `})}var o,s,c,l;e((()=>{i(),n(),o={title:`Components/Card`,tags:[`autodocs`],parameters:{docs:{description:{component:`A bordered surface for summarizing operational or asset-level content.`}}},argTypes:{title:{control:{type:`text`}},body:{control:{type:`text`}},meta:{control:{type:`text`}},actionLabel:{control:{type:`text`}},showAction:{control:{type:`boolean`}}}},s={args:{title:`Asset details block`,body:`This surface is designed for telemetry summaries, quick actions, and operational context.`,meta:`Last synchronised: 2 mins ago`,actionLabel:`More`,showAction:!0},render:a},c={render:()=>t({content:`
        <div class="component-demo">
          <div style="display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); width: 100%;">
            <div class="ant-card">
              <div class="ant-card-head">
                <span>Live sessions</span>
                <a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">Open</a>
              </div>
              <div class="ant-card-body">
                <p style="margin: 0 0 16px 0;">Monitor active EV sessions with a dedicated action surface for operators.</p>
                <div style="font-weight: bold; color: var(--iris-text);">128 active ports</div>
              </div>
            </div>
            <div class="ant-card">
              <div class="ant-card-head">
                <span>Energy availability</span>
                <a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">Inspect</a>
              </div>
              <div class="ant-card-body">
                <p style="margin: 0 0 16px 0;">Show generation and storage readiness without leaving the current dashboard.</p>
                <div style="font-weight: bold; color: var(--iris-text);">82% site capacity free</div>
              </div>
            </div>
          </div>
        </div>
      `})},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Asset details block",
    body: "This surface is designed for telemetry summaries, quick actions, and operational context.",
    meta: "Last synchronised: 2 mins ago",
    actionLabel: "More",
    showAction: true
  },
  render: renderCard
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    content: \`
        <div class="component-demo">
          <div style="display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); width: 100%;">
            <div class="ant-card">
              <div class="ant-card-head">
                <span>Live sessions</span>
                <a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">Open</a>
              </div>
              <div class="ant-card-body">
                <p style="margin: 0 0 16px 0;">Monitor active EV sessions with a dedicated action surface for operators.</p>
                <div style="font-weight: bold; color: var(--iris-text);">128 active ports</div>
              </div>
            </div>
            <div class="ant-card">
              <div class="ant-card-head">
                <span>Energy availability</span>
                <a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">Inspect</a>
              </div>
              <div class="ant-card-body">
                <p style="margin: 0 0 16px 0;">Show generation and storage readiness without leaving the current dashboard.</p>
                <div style="font-weight: bold; color: var(--iris-text);">82% site capacity free</div>
              </div>
            </div>
          </div>
        </div>
      \`
  })
}`,...c.parameters?.docs?.source}}},l=[`Playground`,`DashboardCards`]}))();export{c as DashboardCards,s as Playground,l as __namedExportsOrder,o as default};
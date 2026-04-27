import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,r}from"./helpers-B6CfCtN-.js";var i=e((()=>{}));function a(e){return e.map(({id:e,type:t,status:n,output:i,tone:a})=>`
      <tr>
        <td><strong style="color: var(--iris-text);">${r(e)}</strong></td>
        <td>${r(t)}</td>
        <td style="color: ${r(a)};">${r(n)}</td>
        <td>${r(i)}</td>
      </tr>
    `).join(``)}function o(e){return t({content:`
      <div class="component-demo">
        <div class="ant-table-wrapper">
          <table class="ant-table">
            <thead>
              <tr>
                <th>Node ID</th>
                <th>Type</th>
                <th>Status</th>
                <th>Output (MW)</th>
              </tr>
            </thead>
            <tbody>
              ${a(e)}
            </tbody>
          </table>
        </div>
      </div>
    `})}var s,c,l,u;e((()=>{i(),n(),s={title:`Components/Table`,tags:[`autodocs`],parameters:{docs:{description:{component:`A data-table primitive for dense operational views.`}}}},c={render:()=>o([{id:`ENG-9021`,type:`Solar Hub`,status:`Healthy`,output:`120.5`,tone:`var(--iris-success)`},{id:`ENG-9022`,type:`Storage Array`,status:`Idle`,output:`0.0`,tone:`var(--iris-warning)`},{id:`ENG-9023`,type:`Grid Inverter`,status:`Faulted`,output:`--`,tone:`var(--iris-error)`}])},l={render:()=>o([{id:`FLT-2041`,type:`Delivery Van`,status:`In Service`,output:`74%`,tone:`var(--iris-success)`},{id:`FLT-2042`,type:`Shuttle`,status:`Charging`,output:`41%`,tone:`var(--iris-info)`},{id:`FLT-2043`,type:`Box Truck`,status:`Maintenance`,output:`--`,tone:`var(--iris-warning)`}])},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => renderTable([{
    id: "ENG-9021",
    type: "Solar Hub",
    status: "Healthy",
    output: "120.5",
    tone: "var(--iris-success)"
  }, {
    id: "ENG-9022",
    type: "Storage Array",
    status: "Idle",
    output: "0.0",
    tone: "var(--iris-warning)"
  }, {
    id: "ENG-9023",
    type: "Grid Inverter",
    status: "Faulted",
    output: "--",
    tone: "var(--iris-error)"
  }])
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => renderTable([{
    id: "FLT-2041",
    type: "Delivery Van",
    status: "In Service",
    output: "74%",
    tone: "var(--iris-success)"
  }, {
    id: "FLT-2042",
    type: "Shuttle",
    status: "Charging",
    output: "41%",
    tone: "var(--iris-info)"
  }, {
    id: "FLT-2043",
    type: "Box Truck",
    status: "Maintenance",
    output: "--",
    tone: "var(--iris-warning)"
  }])
}`,...l.parameters?.docs?.source}}},u=[`EnergyNodes`,`FleetHealth`]}))();export{c as EnergyNodes,l as FleetHealth,u as __namedExportsOrder,s as default};
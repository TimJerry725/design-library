import{n as e}from"./chunk-DnJy8xQt.js";import{a as t,i as n,r,t as i}from"./helpers-B6CfCtN-.js";function a(){return i.map(({label:e,value:t})=>`
      <li class="iris-story-list-item">
        <span>${r(e)} palette</span>
        <code class="iris-story-code">${r(t)}</code>
      </li>
    `).join(``)}function o(){return c.map(({label:e,command:t})=>`
      <li class="iris-story-list-item">
        <span>${r(e)}</span>
        <code class="iris-story-code">${r(t)}</code>
      </li>
    `).join(``)}var s,c,l,u;e((()=>{n(),s={title:`Foundations/Developer Guide`,tags:[`autodocs`],parameters:{docs:{description:{component:`Use this Storybook as the developer reference for the static Iris HTML/CSS components. The toolbar lets you preview every component across themes and product palettes.`}}}},c=[{label:`Start the local Storybook server`,command:`npm run storybook`},{label:`Build the static docs site`,command:`npm run build-storybook`},{label:`Keep the raw preview index available`,command:`npm run dev`}],l={render:()=>t({eyebrow:`Storybook`,title:`Developer Guide`,description:`Browse the current Iris Suite components, switch products from the toolbar, and validate light or dark mode without leaving the component canvas.`,content:`
        <div class="iris-story-grid">
          <section class="iris-story-panel">
            <h2>How To Use It</h2>
            <p>Open a component story, then use the Storybook toolbar to swap between the supported product palettes and both color modes. Every story reads the same theme tokens already used by the standalone HTML previews.</p>
            <ul class="iris-story-list">
              ${o()}
            </ul>
          </section>
          <section class="iris-story-panel">
            <h2>Supported Products</h2>
            <p>The product switcher maps directly to the <code class="iris-story-code">data-product</code> values already documented in the library.</p>
            <ul class="iris-story-list">
              ${a()}
            </ul>
          </section>
        </div>
      `})},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => storyShell({
    eyebrow: "Storybook",
    title: "Developer Guide",
    description: "Browse the current Iris Suite components, switch products from the toolbar, and validate light or dark mode without leaving the component canvas.",
    content: \`
        <div class="iris-story-grid">
          <section class="iris-story-panel">
            <h2>How To Use It</h2>
            <p>Open a component story, then use the Storybook toolbar to swap between the supported product palettes and both color modes. Every story reads the same theme tokens already used by the standalone HTML previews.</p>
            <ul class="iris-story-list">
              \${renderCommands()}
            </ul>
          </section>
          <section class="iris-story-panel">
            <h2>Supported Products</h2>
            <p>The product switcher maps directly to the <code class="iris-story-code">data-product</code> values already documented in the library.</p>
            <ul class="iris-story-list">
              \${renderProducts()}
            </ul>
          </section>
        </div>
      \`
  })
}`,...l.parameters?.docs?.source}}},u=[`Overview`]}))();export{l as Overview,u as __namedExportsOrder,s as default};
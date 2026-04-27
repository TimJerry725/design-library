import{n as e}from"./chunk-DnJy8xQt.js";function t(e=``){return String(e).replace(/[&<>"']/g,e=>i[e])}function n(...e){return e.filter(Boolean).join(` `)}function r({content:e,eyebrow:n=``,title:r=``,description:i=``,narrow:a=!1}){let o=n||r||i?`
      <header class="iris-story-header">
        ${n?`<span class="iris-story-eyebrow">${t(n)}</span>`:``}
        ${r?`<h1 class="iris-story-title">${t(r)}</h1>`:``}
        ${i?`<p class="iris-story-description">${t(i)}</p>`:``}
      </header>
    `:``;return`
    <section class="iris-story-shell${a?` iris-story-shell--narrow`:``}">
      ${o}
      ${e}
    </section>
  `}var i,a,o=e((()=>{i={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},a=[{value:`iris`,label:`Iris`},{value:`sense`,label:`Sense`},{value:`energy`,label:`Energy`},{value:`r-one`,label:`R-one`},{value:`fleet`,label:`Fleet`},{value:`echo`,label:`Echo`},{value:`network`,label:`Network`}]}));export{r as a,o as i,n,t as r,a as t};
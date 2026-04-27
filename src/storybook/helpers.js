const HTML_ESCAPE_LOOKUP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;"
};

export const PRODUCTS = [
  { value: "iris", label: "Iris" },
  { value: "sense", label: "Sense" },
  { value: "energy", label: "Energy" },
  { value: "r-one", label: "R-one" },
  { value: "fleet", label: "Fleet" },
  { value: "echo", label: "Echo" },
  { value: "network", label: "Network" }
];

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => HTML_ESCAPE_LOOKUP[character]);
}

export function classNames(...tokens) {
  return tokens.filter(Boolean).join(" ");
}

export function storyShell({ content, eyebrow = "", title = "", description = "", narrow = false }) {
  const header = eyebrow || title || description
    ? `
      <header class="iris-story-header">
        ${eyebrow ? `<span class="iris-story-eyebrow">${escapeHtml(eyebrow)}</span>` : ""}
        ${title ? `<h1 class="iris-story-title">${escapeHtml(title)}</h1>` : ""}
        ${description ? `<p class="iris-story-description">${escapeHtml(description)}</p>` : ""}
      </header>
    `
    : "";

  return `
    <section class="iris-story-shell${narrow ? " iris-story-shell--narrow" : ""}">
      ${header}
      ${content}
    </section>
  `;
}

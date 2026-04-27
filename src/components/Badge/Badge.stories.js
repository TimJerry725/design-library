import "./Badge.css";
import { classNames, escapeHtml, storyShell } from "../../storybook/helpers.js";

const TAG_VARIANTS = {
  default: "",
  red: "ant-tag-red",
  green: "ant-tag-green",
  blue: "ant-tag-blue"
};

const STATUS_COLORS = {
  primary: "var(--iris-primary)",
  success: "var(--iris-success)",
  error: "var(--iris-error)",
  info: "var(--iris-info)"
};

const meta = {
  title: "Components/Badge",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Count badges and category tags for compact status communication."
      }
    }
  },
  argTypes: {
    kind: {
      control: { type: "inline-radio" },
      options: ["count", "status", "tag"]
    },
    label: {
      control: { type: "text" }
    },
    tone: {
      control: { type: "select" },
      options: ["primary", "success", "error", "info", "default", "red", "green", "blue"]
    }
  }
};

export default meta;

function renderBadge({ kind, label, tone }) {
  if (kind === "tag") {
    return `<span class="${classNames("ant-tag", TAG_VARIANTS[tone] || "")}">${escapeHtml(label)}</span>`;
  }

  if (kind === "status") {
    return `<span class="ant-badge" style="background: ${STATUS_COLORS[tone] || STATUS_COLORS.primary};">${escapeHtml(label)}</span>`;
  }

  return `<span class="ant-badge">${escapeHtml(label)}</span>`;
}

export const Playground = {
  args: {
    kind: "status",
    label: "Active",
    tone: "success"
  },
  render: (args) =>
    storyShell({
      content: `
        <div class="component-demo">
          ${renderBadge(args)}
        </div>
      `
    })
};

export const CountsAndTags = {
  render: () =>
    storyShell({
      content: `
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
      `
    })
};

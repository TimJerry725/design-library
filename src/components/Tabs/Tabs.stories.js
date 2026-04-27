import "./Tabs.css";
import { classNames, escapeHtml, storyShell } from "../../storybook/helpers.js";

const TAB_LABELS = ["Dashboard", "Analytics", "API Integration", "Settings"];

const meta = {
  title: "Components/Tabs",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Horizontal navigation tabs for switching views inside a module."
      }
    }
  },
  argTypes: {
    activeTab: {
      control: { type: "select" },
      options: TAB_LABELS
    },
    panelCopy: {
      control: { type: "text" }
    }
  }
};

export default meta;

function renderTabs({ activeTab, panelCopy }) {
  return storyShell({
    content: `
      <div class="component-demo">
        <div class="ant-tabs">
          ${TAB_LABELS.map(
            (tab) => `<div class="${classNames("ant-tabs-tab", tab === activeTab && "ant-tabs-tab-active")}">${escapeHtml(tab)}</div>`
          ).join("")}
        </div>
        <div style="padding: 24px 0; color: var(--iris-text-secondary); font-size: 14px;">
          ${escapeHtml(panelCopy)}
        </div>
      </div>
    `
  });
}

export const Playground = {
  args: {
    activeTab: "Dashboard",
    panelCopy: "Content area for the active tab."
  },
  render: renderTabs
};

export const ProductNavigation = {
  render: () =>
    renderTabs({
      activeTab: "Analytics",
      panelCopy: "Analytics surfaces can host KPI cards, charts, or secondary navigation under the active tab."
    })
};

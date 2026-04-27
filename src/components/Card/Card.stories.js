import "./Card.css";
import { escapeHtml, storyShell } from "../../storybook/helpers.js";

const meta = {
  title: "Components/Card",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "A bordered surface for summarizing operational or asset-level content."
      }
    }
  },
  argTypes: {
    title: {
      control: { type: "text" }
    },
    body: {
      control: { type: "text" }
    },
    meta: {
      control: { type: "text" }
    },
    actionLabel: {
      control: { type: "text" }
    },
    showAction: {
      control: { type: "boolean" }
    }
  }
};

export default meta;

function renderCard({ title, body, meta, actionLabel, showAction }) {
  return storyShell({
    narrow: true,
    content: `
      <div class="component-demo">
        <div class="ant-card">
          <div class="ant-card-head">
            <span>${escapeHtml(title)}</span>
            ${showAction ? `<a href="#" style="color: var(--iris-primary); font-size: 14px; text-decoration: none;">${escapeHtml(actionLabel)}</a>` : ""}
          </div>
          <div class="ant-card-body">
            <p style="margin: 0 0 16px 0;">${escapeHtml(body)}</p>
            <div style="font-weight: bold; color: var(--iris-text);">${escapeHtml(meta)}</div>
          </div>
        </div>
      </div>
    `
  });
}

export const Playground = {
  args: {
    title: "Asset details block",
    body: "This surface is designed for telemetry summaries, quick actions, and operational context.",
    meta: "Last synchronised: 2 mins ago",
    actionLabel: "More",
    showAction: true
  },
  render: renderCard
};

export const DashboardCards = {
  render: () =>
    storyShell({
      content: `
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
      `
    })
};

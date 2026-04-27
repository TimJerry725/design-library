import "./Alert.css";
import { classNames, escapeHtml, storyShell } from "../../storybook/helpers.js";

const ALERT_VARIANTS = {
  success: "ant-alert-success",
  error: "ant-alert-error",
  info: "ant-alert-info"
};

const meta = {
  title: "Components/Alert",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Inline alert messaging for system feedback, operational warnings, and status updates."
      }
    }
  },
  argTypes: {
    status: {
      control: { type: "inline-radio" },
      options: Object.keys(ALERT_VARIANTS)
    },
    title: {
      control: { type: "text" }
    },
    message: {
      control: { type: "text" }
    }
  }
};

export default meta;

function renderAlert({ status, title, message }) {
  return storyShell({
    content: `
      <div class="component-demo">
        <div class="${classNames("ant-alert", ALERT_VARIANTS[status])}">
          <div><span class="strong-text">${escapeHtml(title)}:</span> ${escapeHtml(message)}</div>
        </div>
      </div>
    `
  });
}

export const Playground = {
  args: {
    status: "success",
    title: "Success",
    message: "Your configuration changes have been applied dynamically across the fleet."
  },
  render: renderAlert
};

export const AlertStack = {
  render: () =>
    storyShell({
      content: `
        <div class="component-demo">
          <div class="ant-alert ant-alert-success">
            <div><span class="strong-text">Success:</span> Your configuration changes have been applied dynamically across the fleet.</div>
          </div>
          <div class="ant-alert ant-alert-error">
            <div><span class="strong-text">Critical error:</span> Failed to synchronize with the external energy node. Telemetry paused.</div>
          </div>
          <div class="ant-alert ant-alert-info">
            <div><span class="strong-text">Information:</span> A new firmware update (v2.14.0) is available for 12 chargers.</div>
          </div>
        </div>
      `
    })
};

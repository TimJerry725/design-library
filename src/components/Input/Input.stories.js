import "./Input.css";
import { escapeHtml, storyShell } from "../../storybook/helpers.js";

const meta = {
  title: "Components/Input",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Form primitives for text input, selection, and choice controls."
      }
    }
  },
  argTypes: {
    controlType: {
      control: { type: "inline-radio" },
      options: ["text", "select", "checkbox", "radio"]
    },
    placeholder: {
      control: { type: "text" }
    },
    label: {
      control: { type: "text" }
    },
    checked: {
      control: { type: "boolean" }
    }
  }
};

export default meta;

function renderControl({ controlType, placeholder, label, checked }) {
  if (controlType === "select") {
    return `
      <select class="ant-input" style="width: 250px;">
        <option>${escapeHtml(label)}</option>
        <option>Operations</option>
        <option>Analytics</option>
      </select>
    `;
  }

  if (controlType === "checkbox") {
    return `
      <label class="input-label">
        <input type="checkbox"${checked ? " checked" : ""}>
        ${escapeHtml(label)}
      </label>
    `;
  }

  if (controlType === "radio") {
    return `
      <label class="input-label">
        <input type="radio" name="storybook-radio"${checked ? " checked" : ""}>
        ${escapeHtml(label)}
      </label>
    `;
  }

  return `<input type="text" class="ant-input" placeholder="${escapeHtml(placeholder)}">`;
}

export const Playground = {
  args: {
    controlType: "text",
    placeholder: "Filter by charger ID",
    label: "Default option",
    checked: true
  },
  render: (args) =>
    storyShell({
      content: `
        <div class="component-demo">
          <div class="demo-row">
            ${renderControl(args)}
          </div>
        </div>
      `
    })
};

export const FieldCollection = {
  render: () =>
    storyShell({
      content: `
        <div class="component-demo">
          <div class="demo-row">
            <input type="text" class="ant-input" placeholder="Search assets">
          </div>
          <div class="demo-row">
            <select class="ant-input" style="width: 250px;">
              <option>All sites</option>
              <option>North depot</option>
              <option>Solar field</option>
            </select>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="checkbox" checked>
              Show offline assets
            </label>
          </div>
          <div class="demo-row">
            <label class="input-label">
              <input type="radio" name="density" checked>
              Compact density
            </label>
          </div>
        </div>
      `
    })
};

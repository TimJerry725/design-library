import "./Button.css";
import { classNames, escapeHtml, storyShell } from "../../storybook/helpers.js";

const BUTTON_VARIANTS = {
  default: "",
  primary: "ant-btn-primary",
  dashed: "ant-btn-dashed",
  text: "ant-btn-text",
  link: "ant-btn-link"
};

const meta = {
  title: "Components/Button",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "Ant Design-inspired button primitives styled with Iris Suite theme tokens."
      }
    }
  },
  argTypes: {
    variant: {
      control: { type: "inline-radio" },
      options: Object.keys(BUTTON_VARIANTS)
    },
    label: {
      control: { type: "text" }
    }
  }
};

export default meta;

function renderButton({ variant, label }) {
  return storyShell({
    content: `
      <div class="component-demo">
        <button type="button" class="${classNames("ant-btn", BUTTON_VARIANTS[variant])}">
          ${escapeHtml(label)}
        </button>
      </div>
    `
  });
}

export const Playground = {
  args: {
    variant: "primary",
    label: "Save changes"
  },
  render: renderButton
};

export const AllVariants = {
  render: () =>
    storyShell({
      content: `
        <div class="component-demo">
          <button type="button" class="ant-btn ant-btn-primary">Primary Button</button>
          <button type="button" class="ant-btn">Default Button</button>
          <button type="button" class="ant-btn ant-btn-dashed">Dashed Button</button>
          <button type="button" class="ant-btn ant-btn-text">Text Button</button>
          <button type="button" class="ant-btn ant-btn-link">Link Button</button>
        </div>
      `
    })
};

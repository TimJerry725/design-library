import "../assets/css/theme.css";
import "../src/storybook/storybook.css";

const withIrisGlobals = (Story, context) => {
  const theme = context.globals.theme || "light";
  const product = context.globals.product || "iris";

  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.setAttribute("data-product", product);
  document.body.setAttribute("data-theme", theme);
  document.body.setAttribute("data-product", product);

  return Story();
};

/** @type {import('@storybook/html-vite').Preview} */
const preview = {
  decorators: [withIrisGlobals],
  globalTypes: {
    theme: {
      name: "Theme",
      description: "Global Iris color mode",
      toolbar: {
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" }
        ]
      }
    },
    product: {
      name: "Product",
      description: "Global Iris product palette",
      toolbar: {
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "iris", title: "Iris" },
          { value: "sense", title: "Sense" },
          { value: "energy", title: "Energy" },
          { value: "r-one", title: "R-one" },
          { value: "fleet", title: "Fleet" },
          { value: "echo", title: "Echo" },
          { value: "network", title: "Network" }
        ]
      }
    }
  },
  initialGlobals: {
    theme: "light",
    product: "iris"
  },
  parameters: {
    layout: "fullscreen",
    controls: {
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    options: {
      storySort: {
        order: ["Foundations", "Components"]
      }
    }
  }
};

export default preview;

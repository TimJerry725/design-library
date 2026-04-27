/** @type {import('@storybook/html-vite').StorybookConfig} */
const config = {
  stories: [
    "../src/**/*.stories.@(js|mjs|ts)"
  ],
  addons: [
    "@storybook/addon-docs"
  ],
  framework: "@storybook/html-vite",
  staticDirs: [
    {
      from: "../assets",
      to: "/assets"
    }
  ]
};

export default config;

import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Use react-docgen for Controls while TypeScript 7.0 lacks the compiler API.
  features: { docgenServer: false },
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  staticDirs: ['../public'],
};

export default config;

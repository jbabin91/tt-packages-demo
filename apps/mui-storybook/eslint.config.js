import base from '@repo/eslint-config/base.js';
import { defineConfig } from 'eslint/config';
import storybook from 'eslint-plugin-storybook';

// @ts-expect-error -- typescript-eslint's config types do not match @eslint/core's yet
export default defineConfig([
  ...base,
  {
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  ...storybook.configs['flat/recommended'],
]);

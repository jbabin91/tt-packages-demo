import { darkTheme, lightTheme } from '@jbabin91/mui-theme';
import { expect, test } from 'vitest';

import { primaryColor } from './theme.js';

test('primaryColor', () => {
  expect(primaryColor('light')).toBe(lightTheme.palette.primary.main);
  expect(primaryColor('dark')).toBe(darkTheme.palette.primary.main);
});

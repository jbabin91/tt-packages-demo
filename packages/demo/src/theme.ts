import { darkTheme, lightTheme } from '@jbabin91/mui-theme';

export const primaryColor = (mode: 'dark' | 'light'): string =>
  (mode === 'dark' ? darkTheme : lightTheme).palette.primary.main;

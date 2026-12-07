import type { API_PreparedIndexEntry } from 'storybook/internal/types';
import { addons } from 'storybook/manager-api';
import { themes } from 'storybook/theming';

addons.setConfig({
  sidebar: {
    filters: {
      patterns: (item: API_PreparedIndexEntry): boolean =>
        !(item.tags ?? []).includes('hideInSidebar'),
    },
  },
  theme: themes.dark,
});

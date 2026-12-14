import { addons, types } from 'storybook/manager-api';

import { ColorThemeSelect } from './ColorThemeSelect';
import { ADDON_ID } from './constants';

addons.register(ADDON_ID, () => {
  addons.add(ADDON_ID, {
    title: 'Color theme',
    type: types.TOOL,
    match: ({ viewMode }) => viewMode?.match(/^(story|docs)$/) != null,
    render: ColorThemeSelect
  });
});

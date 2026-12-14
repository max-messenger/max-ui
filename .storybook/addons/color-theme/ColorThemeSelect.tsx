import { PaintBrushAltIcon } from '@storybook/icons';
import * as React from 'react';
import { Select } from 'storybook/internal/components';
import { useGlobals } from 'storybook/manager-api';

import { type ColorThemeType } from '../../../src/types';
import { PARAM_KEY } from './constants';

const themeTitles: Record<ColorThemeType, string> = {
  base: 'Base',
  nature: 'Nature',
  neon: 'Neon',
  moscow: 'Moscow',
  lebedev: 'Lebedev',
  feb23: 'Feb 23',
  mar8: 'Mar 8'
};

const options = (Object.keys(themeTitles) as ColorThemeType[]).map((theme) => ({
  value: theme,
  title: themeTitles[theme]
}));

export const ColorThemeSelect = (): React.JSX.Element => {
  const [globals, updateGlobals] = useGlobals();
  const colorTheme = (globals[PARAM_KEY] ?? 'base') as ColorThemeType;

  return (
    <Select
      ariaLabel="Color theme"
      defaultOptions={[colorTheme]}
      icon={<PaintBrushAltIcon />}
      options={options}
      onSelect={(value) => {
        updateGlobals({ [PARAM_KEY]: value });
      }}
    />
  );
};

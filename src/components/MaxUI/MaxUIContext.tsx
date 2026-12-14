import { createContext, useContext } from 'react';

import { type ColorSchemeType, type ColorThemeType, type PlatformType } from '../../types';

export interface MaxUIContextInterface {
  platform: PlatformType
  colorScheme: ColorSchemeType
  colorTheme: ColorThemeType
}

export const MaxUIContext = createContext<MaxUIContextInterface>({
  platform: 'ios',
  colorScheme: 'light',
  colorTheme: 'base'
});

export const useAppearance = (): MaxUIContextInterface => useContext(MaxUIContext);

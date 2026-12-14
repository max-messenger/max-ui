import { clsx } from 'clsx';

import maxUiStyles from '../components/MaxUI/MaxUI.module.scss';
import { useAppearance } from '../components/MaxUI/MaxUIContext';

/**
 * Классы оформления (палитра, цветовая тема, платформа) корня MaxUI.
 *
 * Нужны содержимому, которое рендерится через портал вне корня MaxUI (панели Select,
 * ContextMenu и т.п.): CSS-переменные объявлены на элементе корня и не наследуются
 * через портал, поэтому палитра и платформенные стили применяются к панели повторно.
 */
export const useAppearanceClassNames = (): string => {
  const { platform, colorScheme, colorTheme } = useAppearance();

  return clsx(
    maxUiStyles[`MaxUI_colorScheme_${colorScheme}`],
    colorTheme !== 'base' && maxUiStyles[`MaxUI_colorTheme_${colorTheme}`],
    maxUiStyles[`MaxUI_platform_${platform}`]
  );
};
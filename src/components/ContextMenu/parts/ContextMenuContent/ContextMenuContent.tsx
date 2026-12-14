import { clsx } from 'clsx';
import { forwardRef, type HTMLAttributes } from 'react';

import { useAppearanceClassNames } from '../../../../hooks';
import styles from './ContextMenuContent.module.scss';

export type ContextMenuContentProps = HTMLAttributes<HTMLDivElement>;

export const ContextMenuContent = forwardRef<HTMLDivElement, ContextMenuContentProps>((props, forwardedRef) => {
  const { children, className, ...rest } = props;

  // Панель рендерится через портал в document.body и выпадает из области токенов корня MaxUI,
  // поэтому классы оформления MaxUI применяются к панели повторно (см. useAppearanceClassNames)
  const appearanceClassNames = useAppearanceClassNames();

  return (
    <div
      ref={forwardedRef}
      role="menu"
      className={clsx(
        appearanceClassNames,
        styles.ContextMenuContent,
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
});

ContextMenuContent.displayName = 'ContextMenuContent';

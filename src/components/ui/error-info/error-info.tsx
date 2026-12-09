import styles from './error-info.module.css';

import type { PropsWithChildren } from 'react';
import { FC, memo } from 'react';

type Props = PropsWithChildren;

export const ErrorInfoUI: FC<Props> = memo(({ children }: Props) => (
  <div
    className={`${styles['description-centered']} text text_type_main-medium pt-4`}
  >
    {children}
  </div>
));

import { FC, memo, PropsWithChildren } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Modal } from '@components';

type Props = PropsWithChildren<{ onClose: () => void }>;

export const OrderModal: FC<Props> = memo(({ onClose, children }: Props) => {
  const { number } = useParams<{ number: string }>() as { number: string };
  return (
    <Modal title={`#${number.padStart(6, '0')}`} onClose={onClose}>
      {children}
    </Modal>
  );
});

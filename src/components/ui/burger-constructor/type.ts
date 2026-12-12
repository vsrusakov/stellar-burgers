import { TNewOrder } from '@api';
import { TOrder, TConstructorItems } from '@utils-types';

export type BurgerConstructorUIProps = {
  constructorItems: TConstructorItems;
  orderRequest: boolean;
  price: number;
  orderModalData: TNewOrder | null;
  onOrderClick: () => void;
  closeOrderModal: () => void;
  onCloseConstructorElement: (itemId: string) => void;
};

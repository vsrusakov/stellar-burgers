import { TNewOrder } from '@api';
import { TOrder, TConstructorItems } from '@utils-types';

export type BurgerConstructorUIProps = {
  constructorItems: TConstructorItems;
  orderRequest: boolean;
  price: number;
  orderModalData: TNewOrder | null;
  orderRequestError: string;
  onOrderClick: () => void;
  closeOrderModal: () => void;
};

import { FC, useMemo, useCallback } from 'react';
import {
  TConstructorIngredient,
  TConstructorItems,
  TOrder
} from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useSelector, useDispatch } from '@store';
import { selectConstructorItems } from '@selectors';
import { removeItem } from '@slices';

export const BurgerConstructor: FC = () => {
  const dispatcher = useDispatch();

  /** TODO: взять переменные constructorItems, orderRequest и orderModalData из стора */
  const constructorItems: TConstructorItems = useSelector(
    selectConstructorItems
  );

  const orderRequest: boolean = false;

  const orderModalData: TOrder | null = null;

  const onOrderClick = () => {
    if (!constructorItems.bun || orderRequest) return;
  };
  const closeOrderModal = () => {};

  const onCloseConstructorElement = useCallback(
    (itemId: string) => {
      dispatcher(removeItem({ itemId }));
    },
    [dispatcher]
  );

  const price = useMemo(
    () =>
      (constructorItems.bun ? constructorItems.bun.price * 2 : 0) +
      constructorItems.ingredients.reduce(
        (s: number, v: TConstructorIngredient) => s + v.price,
        0
      ),
    [constructorItems]
  );

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={constructorItems}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
      onCloseConstructorElement={onCloseConstructorElement}
    />
  );
};

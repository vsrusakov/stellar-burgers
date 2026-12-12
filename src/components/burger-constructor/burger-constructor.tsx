import { FC, useMemo, useCallback } from 'react';
import { TConstructorIngredient, TConstructorItems } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useSelector, useDispatch } from '@store';
import {
  selectConstructorItems,
  selectOrderRequest,
  selectOrderData,
  selectIsAuthenticated
} from '@selectors';
import {
  removeItem,
  orderBurger,
  clearConstructor,
  clearNewOrder
} from '@slices';
import { TNewOrder } from '@api';
import { useLocation, useNavigate } from 'react-router-dom';

export const BurgerConstructor: FC = () => {
  const dispatcher = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const constructorItems: TConstructorItems = useSelector(
    selectConstructorItems
  );

  const orderRequest: boolean = useSelector(selectOrderRequest);

  const orderModalData: TNewOrder | null = useSelector(selectOrderData);

  const onOrderClick = async () => {
    if (!constructorItems.bun || orderRequest) return;

    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }

    const newOrderData = [
      constructorItems.bun._id,
      ...constructorItems.ingredients.map((item) => item._id),
      constructorItems.bun._id
    ];

    await dispatcher(orderBurger(newOrderData)).unwrap();
    dispatcher(clearConstructor());
  };

  const closeOrderModal = () => {
    dispatcher(clearNewOrder());
  };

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

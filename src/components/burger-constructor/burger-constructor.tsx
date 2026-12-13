import { FC, useMemo, useCallback } from 'react';
import { TConstructorIngredient, TConstructorItems } from '@utils-types';
import { BurgerConstructorUI } from '@ui';
import { useSelector, useDispatch } from '@store';
import {
  selectConstructorItems,
  selectOrderRequest,
  selectOrderRequestError,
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
  const orderRequestError = useSelector(selectOrderRequestError);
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

    try {
      await dispatcher(orderBurger(newOrderData)).unwrap();
      dispatcher(clearConstructor());
    } catch {
      // ошибка уже в orderRequestError
    }
  };

  const closeOrderModal = () => {
    if (!orderRequest) {
      dispatcher(clearNewOrder());
    }
  };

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
      orderRequestError={orderRequestError}
      onOrderClick={onOrderClick}
      closeOrderModal={closeOrderModal}
    />
  );
};

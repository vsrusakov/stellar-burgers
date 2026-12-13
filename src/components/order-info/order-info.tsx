import { FC, useMemo, useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { TIngredient } from '@utils-types';
import { useSelector, useDispatch } from '@store';
import {
  selectErrorOrderByNumber,
  selectIngredients,
  selectOrderByNumber,
  selectStatusOrderByNumber
} from '@selectors';
import { fetchFeeds, fetchOrderByNumber } from '@slices';
import { ErrorInfoUI } from '@ui';

export const OrderInfo: FC = () => {
  const { number } = useParams<{ number: string }>() as { number: string };
  const dispatcher = useDispatch();
  const location = useLocation();

  const orderData = useSelector(selectOrderByNumber(number));
  const statusOrderByNumber = useSelector(selectStatusOrderByNumber);
  const errorOrderByNumber = useSelector(selectErrorOrderByNumber);
  const ingredients = useSelector(selectIngredients);

  const isModal = Boolean(location.state?.background);

  useEffect(() => {
    dispatcher(fetchFeeds());
  }, [dispatcher]);

  useEffect(() => {
    if (orderData) return;
    if (statusOrderByNumber === 'loading') return;
    if (statusOrderByNumber === 'success' && !orderData) return;

    dispatcher(fetchOrderByNumber(number));
  }, [dispatcher, number, orderData, statusOrderByNumber]);

  /* Готовим данные для отображения */
  const orderInfo = useMemo(() => {
    if (!orderData || !ingredients.length) return null;

    const date = new Date(orderData.createdAt);

    type TIngredientsWithCount = {
      [key: string]: TIngredient & { count: number };
    };

    const ingredientsInfo = orderData.ingredients.reduce(
      (acc: TIngredientsWithCount, item) => {
        if (!acc[item]) {
          const ingredient = ingredients.find((ing) => ing._id === item);
          if (ingredient) {
            acc[item] = {
              ...ingredient,
              count: 1
            };
          }
        } else {
          acc[item].count++;
        }

        return acc;
      },
      {}
    );

    const total = Object.values(ingredientsInfo).reduce(
      (acc, item) => acc + item.price * item.count,
      0
    );

    return {
      ...orderData,
      ingredientsInfo,
      date,
      total
    };
  }, [orderData, ingredients]);

  if (errorOrderByNumber || (statusOrderByNumber === 'success' && !orderData)) {
    return (
      <ErrorInfoUI>{errorOrderByNumber || 'Заказ не неайден'}</ErrorInfoUI>
    );
  }

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} isWithTitle={!isModal} />;
};

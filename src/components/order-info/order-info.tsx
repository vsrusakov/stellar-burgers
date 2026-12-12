import { FC, useMemo, useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Preloader } from '../ui/preloader';
import { OrderInfoUI } from '../ui/order-info';
import { TIngredient } from '@utils-types';
import { useSelector, useDispatch } from '@store';
import { selectIngredients, selectFeedsOrderByNumber } from '@selectors';
import { fetchFeeds, fetchIngredients } from '@slices';

export const OrderInfo: FC = () => {
  const { number } = useParams<{ number: string }>() as { number: string };
  const dispatcher = useDispatch();
  const location = useLocation();

  const selectOrder = useMemo(() => selectFeedsOrderByNumber(number), [number]);

  const orderData = useSelector(selectOrder);
  const ingredients: TIngredient[] = useSelector(selectIngredients);

  const isModal = Boolean(location.state?.background);

  useEffect(() => {
    dispatcher(fetchIngredients());
    dispatcher(fetchFeeds());
  }, [dispatcher]);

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

  if (!orderInfo) {
    return <Preloader />;
  }

  return <OrderInfoUI orderInfo={orderInfo} isWithTitle={!isModal} />;
};

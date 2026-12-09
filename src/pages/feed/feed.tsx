import { Preloader, ErrorInfoUI } from '@ui';
import { FeedUI } from '@ui-pages';
import { TOrder } from '@utils-types';
import { useSelector, useDispatch } from '@store';
import { fetchFeeds, fetchIngredients } from '@slices';
import {
  selectFeedsOrders,
  selectFeedsLoadingStatus,
  selectFeedsError
} from '@selectors';
import { FC, useEffect, useCallback } from 'react';

export const Feed: FC = () => {
  const dispatch = useDispatch();

  const orders: TOrder[] = useSelector(selectFeedsOrders);
  const feedsLoadingStatus = useSelector(selectFeedsLoadingStatus);
  const error = useSelector(selectFeedsError);

  useEffect(() => {
    dispatch(fetchIngredients());
    dispatch(fetchFeeds());
  }, [dispatch]);

  const handleGetFeeds = useCallback(() => {
    dispatch(fetchIngredients(true));
    dispatch(fetchFeeds(true));
  }, [dispatch]);

  if (feedsLoadingStatus === 'loading') {
    return <Preloader />;
  }

  if (error && feedsLoadingStatus === 'failed') {
    return <ErrorInfoUI>{error}</ErrorInfoUI>;
  }

  return <FeedUI orders={orders} handleGetFeeds={handleGetFeeds} />;
};

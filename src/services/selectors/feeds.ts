import { RootState } from '@store';

export const selectFeedsOrders = (state: RootState) => state.feeds.orders;

export const selectFeedsTotal = (state: RootState) => state.feeds.total;

export const selectFeedsTotalToday = (state: RootState) =>
  state.feeds.totalToday;

export const selectFeedsLoadingStatus = (state: RootState) =>
  state.feeds.status;

export const selectFeedsError = (state: RootState) => state.feeds.error;

export const selectFeedsOrderByNumber =
  (number: string) => (state: RootState) =>
    state.feeds.orders.find((item) => item.number.toString() === number);

// export const selectOrderNumberById = (id: string) => (state: RootState) =>
//   state.feeds.orders.find((item) => item._id === id)?.number;

import { RootState } from '@store';

export const selectOrders = (state: RootState) => state.orders.orders;

export const selectUserOrderByNumber = (state: RootState) =>
  state.orders.orderByNumber;

export const selectStatusOrders = (state: RootState) =>
  state.orders.statusOrders;

export const selectStatusOrderByNumber = (state: RootState) =>
  state.orders.statusOrderByNumber;

export const selectErrorOrders = (state: RootState) => state.orders.errorOrders;

export const selectErrorOrderByNumber = (state: RootState) =>
  state.orders.errorOrderByNumber;

export const selectOrderByNumber = (number: string) => (state: RootState) => {
  const inFeeds = state.feeds.orders.find(
    (item) => item.number.toString() === number
  );
  if (inFeeds) return inFeeds;

  const inUserOrders = state.orders.orders.find(
    (item) => item.number.toString() === number
  );
  if (inUserOrders) return inUserOrders;

  const inOrderByNumber = state.orders.orderByNumber.find(
    (item) => item.number.toString() === number
  );
  if (inOrderByNumber) return inOrderByNumber;
};

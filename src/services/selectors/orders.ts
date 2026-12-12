import { RootState } from '@store';

export const selectOrders = (state: RootState) => state.orders.orders;

export const selectOrderByNumber = (state: RootState) =>
  state.orders.orderByNumber;

export const selectStatusOrders = (state: RootState) =>
  state.orders.statusOrders;

export const selectStatusOrderByNumber = (state: RootState) =>
  state.orders.statusOrderByNumber;

export const selectErrorOrders = (state: RootState) => state.orders.errorOrders;

export const selectErrorOrderByNumber = (state: RootState) =>
  state.orders.errorOrderByNumber;

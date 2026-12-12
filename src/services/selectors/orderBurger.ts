import { RootState } from '@store';

export const selectOrderData = (state: RootState) =>
  state.orderBurger.orderData.order;

export const selectOrderRequest = (state: RootState) =>
  state.orderBurger.orderRequest;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { orderBurgerApi, TNewOrder, TNewOrderResponse } from '@api';
import { isApiError } from '@utils-types';

interface OrderBurgerState {
  orderData: {
    order: TNewOrder | null;
    name: string;
  };
  orderRequest: boolean;
  orderRequestError: string;
}

const initialState: OrderBurgerState = {
  orderData: { order: null, name: '' },
  orderRequest: false,
  orderRequestError: ''
};

export const orderBurger = createAsyncThunk<
  TNewOrderResponse,
  string[],
  { rejectValue: string }
>('orderBurger/makeOrder', async (data: string[], { rejectWithValue }) => {
  try {
    const orderData = await orderBurgerApi(data);
    if (!orderData.success) {
      return rejectWithValue('order_burger_failed');
    }
    return orderData;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('order_burger_failed');
  }
});

export const orderBurgerSlice = createSlice({
  name: 'orderBurger',
  initialState,
  reducers: {
    clearNewOrder: () => initialState
  },
  extraReducers: (builder) => {
    builder
      .addCase(orderBurger.pending, (state) => {
        state.orderRequest = true;
        state.orderRequestError = '';
      })
      .addCase(orderBurger.fulfilled, (state, action) => {
        state.orderRequest = false;
        state.orderRequestError = '';
        state.orderData.name = action.payload.name;
        state.orderData.order = action.payload.order;
      })
      .addCase(orderBurger.rejected, (state, action) => {
        state.orderRequest = false;
        state.orderRequestError = action.payload ?? '';
      });
  }
});

export const { clearNewOrder } = orderBurgerSlice.actions;

export const orderBurgerReducer = orderBurgerSlice.reducer;

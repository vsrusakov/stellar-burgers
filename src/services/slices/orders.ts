import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { isApiError, TOrder } from '@utils-types';
import { getOrdersApi, getOrderByNumberApi } from '@api';
import { logout } from '@slices';

interface OrdersState {
  orders: TOrder[];
  orderByNumber: TOrder[];
  statusOrders: 'idle' | 'loading' | 'success' | 'failed';
  errorOrders: string;
  statusOrderByNumber: 'idle' | 'loading' | 'success' | 'failed';
  errorOrderByNumber: string;
}

const initialState: OrdersState = {
  orders: [],
  orderByNumber: [],
  statusOrders: 'idle',
  errorOrders: '',
  statusOrderByNumber: 'idle',
  errorOrderByNumber: ''
};

export const fetchOrders = createAsyncThunk<
  TOrder[],
  void,
  { rejectValue: string }
>('orders/fetch', async (_, { rejectWithValue }) => {
  try {
    return await getOrdersApi();
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('get_orders_failed');
  }
});

export const fetchOrderByNumber = createAsyncThunk<
  TOrder[],
  string,
  { rejectValue: string }
>('orders/fetchByNumber', async (number, { rejectWithValue }) => {
  try {
    const data = await getOrderByNumberApi(number);
    if (!data.success) {
      return rejectWithValue('get_orders_failed');
    }
    return data.orders;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('get_orders_failed');
  }
});

export const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // orders/fetch
      .addCase(fetchOrders.pending, (state) => {
        state.statusOrders = 'loading';
        state.errorOrders = '';
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
        state.statusOrders = 'success';
        state.errorOrders = '';
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.statusOrders = 'failed';
        state.errorOrders = action.payload ?? '';
      })
      // orders/fetchByNumber
      .addCase(fetchOrderByNumber.pending, (state) => {
        state.statusOrderByNumber = 'loading';
        state.errorOrderByNumber = '';
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.orderByNumber = action.payload;
        state.statusOrderByNumber = 'success';
        state.errorOrderByNumber = '';
      })
      .addCase(fetchOrderByNumber.rejected, (state, action) => {
        state.statusOrderByNumber = 'failed';
        state.errorOrderByNumber = action.payload ?? '';
      })
      // auth/logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const ordersReducer = ordersSlice.reducer;

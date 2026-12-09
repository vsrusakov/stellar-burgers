import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getFeedsApi } from '@api';
import { TOrdersData } from '@utils-types';
import { TFeedsResponse } from '@api';
import { RootState } from '@store';

interface FeedsState extends TOrdersData {
  status: 'idle' | 'loading' | 'success' | 'failed';
  error: string | null;
}

const initialState: FeedsState = {
  orders: [],
  total: 0,
  totalToday: 0,
  status: 'idle',
  error: null
};

export const fetchFeeds = createAsyncThunk<
  TFeedsResponse,
  boolean | undefined,
  { state: RootState }
>(
  'feeds/fetchFeeds',
  async (_force, { rejectWithValue }) => {
    try {
      return await getFeedsApi();
    } catch (err) {
      return rejectWithValue(err);
    }
  },
  {
    condition: (force, { getState }) => {
      if (!force && getState().feeds.orders.length > 0) return false;
    }
  }
);

const feedsSlice = createSlice({
  name: 'feeds',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeeds.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFeeds.fulfilled, (state, action) => {
        state.status = 'success';
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(fetchFeeds.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.error.message ?? 'Не удалось загрузить ленту заказов';
      });
  }
});

export const feedsSliceReducer = feedsSlice.reducer;

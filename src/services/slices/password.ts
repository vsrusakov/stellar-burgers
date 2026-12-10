import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TRequestStatus, TUser } from '@utils-types';
import { forgotPasswordApi, resetPasswordApi } from '@api';
import { logout } from './auth';

interface TPasswordState {
  forgotStatus: TRequestStatus;
  forgotError: string | null;
  resetStatus: TRequestStatus;
  resetError: string | null;
}

const initialState: TPasswordState = {
  forgotStatus: 'idle',
  forgotError: null,
  resetStatus: 'idle',
  resetError: null
};

const forgotPassword = createAsyncThunk<
  void,
  Pick<TUser, 'email'>,
  { rejectValue: string }
>('password/forgotPassword', async ({ email }, { rejectWithValue }) => {
  const data = await forgotPasswordApi({ email });
  if (!data.success) {
    return rejectWithValue('forgot_password_failed');
  }
});

const resetPassword = createAsyncThunk<
  void,
  { password: string; token: string },
  { rejectValue: string }
>('password/resetPassword', async (resetData, { rejectWithValue }) => {
  const data = await resetPasswordApi(resetData);
  if (!data.success) {
    return rejectWithValue('reset_password_failed');
  }
});

const passwordSlice = createSlice({
  name: 'password',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // password/forgotPassword
      .addCase(forgotPassword.pending, (state) => {
        state.forgotStatus = 'loading';
        state.forgotError = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.forgotStatus = 'success';
        state.forgotError = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.forgotStatus = 'failed';
        state.forgotError = action.payload ?? null;
      })
      // password/resetPassword
      .addCase(resetPassword.pending, (state) => {
        state.resetStatus = 'loading';
        state.resetError = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.resetStatus = 'success';
        state.resetError = null;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.resetStatus = 'failed';
        state.resetError = action.payload ?? null;
      })
      // logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const passwordReducer = passwordSlice.reducer;

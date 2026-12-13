import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { isApiError, TRequestStatus, TUser } from '@utils-types';
import { TRegisterData, TUserResponse, updateUserApi, getUserApi } from '@api';
import { checkAuth, login, logout, register } from './auth';

interface TUserState {
  user: TUser;
  updateStatus: TRequestStatus;
  updateError: string;
}

const initialState: TUserState = {
  user: {
    email: '',
    name: ''
  },
  updateStatus: 'idle',
  updateError: ''
};

export const updateUser = createAsyncThunk<
  TUser,
  Partial<TRegisterData>,
  { rejectValue: string }
>(
  'user/updateUser',
  async (user: Partial<TRegisterData>, { rejectWithValue }) => {
    try {
      const data = await updateUserApi(user);
      if (!data.success) {
        return rejectWithValue('update_user_failed');
      }
      return data.user;
    } catch (err) {
      if (isApiError(err)) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('update_user_failed');
    }
  }
);

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<TUser>) => {
      state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // user/updateUser
      .addCase(updateUser.pending, (state) => {
        state.updateStatus = 'loading';
        state.updateError = '';
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.updateStatus = 'success';
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.updateStatus = 'failed';
        state.updateError = action.payload ?? '';
      })
      // checkAuth
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.user = action.payload.user;
      })
      .addCase(checkAuth.rejected, () => initialState)
      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // register
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const userReducer = userSlice.reducer;

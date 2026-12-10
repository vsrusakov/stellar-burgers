import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TRequestStatus, TUser } from '@utils-types';
import { TRegisterData, TUserResponse, updateUserApi, getUserApi } from '@api';
import { login, logout, register } from './auth';

interface TUserState {
  user: TUser;
  updateStatus: TRequestStatus;
  updateError: string | null;
  getStatus: TRequestStatus;
  getError: string | null;
}

const initialState: TUserState = {
  user: {
    email: '',
    name: ''
  },
  updateStatus: 'idle',
  updateError: null,
  getStatus: 'idle',
  getError: null
};

const updateUser = createAsyncThunk<
  TUser,
  Partial<TRegisterData>,
  { rejectValue: string }
>(
  'user/updateUser',
  async (user: Partial<TRegisterData>, { rejectWithValue }) => {
    const data = await updateUserApi(user);
    if (!data.success) {
      rejectWithValue('update_user_failed');
    }
    return data.user;
  }
);

const getUser = createAsyncThunk<TUserResponse, void, { rejectValue: string }>(
  'user/getUser',
  async (_, { rejectWithValue }) => {
    const data = await getUserApi();
    if (!data.success) {
      rejectWithValue('get_user_failed');
    }
    return data;
  }
);

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // user/updateUser
      .addCase(updateUser.pending, (state) => {
        state.updateStatus = 'loading';
        state.updateError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.updateStatus = 'success';
        state.user = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.updateStatus = 'failed';
        state.updateError = action.payload ?? null;
      })
      // user/getUser
      .addCase(getUser.pending, (state) => {
        state.getStatus = 'loading';
        state.getError = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.getStatus = 'success';
        state.user = action.payload.user;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.getStatus = 'failed';
        state.getError = action.payload ?? null;
      })
      // login
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // login
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      // logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const userReducer = userSlice.reducer;

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { isApiError, TRequestStatus, TUser } from '@utils-types';
import { TRegisterData, TUserResponse, updateUserApi, getUserApi } from '@api';
import { login, logout, register } from './auth';

interface TUserState {
  user: TUser;
  updateStatus: TRequestStatus;
  updateError: string;
  getStatus: TRequestStatus;
  getError: String;
}

const initialState: TUserState = {
  user: {
    email: '',
    name: ''
  },
  updateStatus: 'idle',
  updateError: '',
  getStatus: 'idle',
  getError: ''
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
        rejectWithValue('update_user_failed');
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

export const getUser = createAsyncThunk<
  TUserResponse,
  void,
  { rejectValue: string }
>('user/getUser', async (_, { rejectWithValue }) => {
  try {
    const data = await getUserApi();
    if (!data.success) {
      rejectWithValue('get_user_failed');
    }
    return data;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('get_user_failed');
  }
});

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
      // user/getUser
      .addCase(getUser.pending, (state) => {
        state.getStatus = 'loading';
        state.getError = '';
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.getStatus = 'success';
        state.user = action.payload.user;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.getStatus = 'failed';
        state.getError = action.payload ?? '';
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

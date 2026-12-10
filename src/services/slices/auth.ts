import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TRequestStatus, TUser } from '@utils-types';
import {
  registerUserApi,
  loginUserApi,
  TRegisterData,
  TLoginData,
  logoutApi
} from '@api';
import { deleteCookie, setCookie } from '../../utils/cookie';

interface TAuthState {
  loginStatus: TRequestStatus;
  loginError: string | null;
  registerStatus: TRequestStatus;
  registerError: string | null;
}

const initialState: TAuthState = {
  loginStatus: 'idle',
  loginError: null,
  registerStatus: 'idle',
  registerError: null
};

export const login = createAsyncThunk<
  TUser,
  TLoginData,
  { rejectValue: string }
>('auth/login', async (loginData: TLoginData, { rejectWithValue }) => {
  const data = await loginUserApi(loginData);
  if (!data.success) {
    return rejectWithValue('login_user_failed');
  }
  setCookie('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);

  return data.user;
});

export const register = createAsyncThunk<
  TUser,
  TRegisterData,
  { rejectValue: string }
>('auth/register', async (registerData: TRegisterData, { rejectWithValue }) => {
  const data = await registerUserApi(registerData);
  if (!data.success) {
    return rejectWithValue('register_user_failed');
  }
  setCookie('accessToken', data.accessToken);
  localStorage.setItem('refreshToken', data.refreshToken);

  return data.user;
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await logoutApi().catch(() => {});
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // auth/loginUser
      .addCase(login.pending, (state) => {
        state.loginStatus = 'loading';
        state.loginError = null;
      })
      .addCase(login.fulfilled, (state) => {
        state.loginStatus = 'success';
        state.loginError = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loginStatus = 'failed';
        state.loginError = action.payload ?? null;
      })
      // auth/registerUser
      .addCase(register.pending, (state) => {
        state.registerStatus = 'loading';
        state.registerError = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.registerStatus = 'success';
        state.registerError = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.registerStatus = 'failed';
        state.registerError = action.payload ?? null;
      })
      // auth/logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const authReducer = authSlice.reducer;

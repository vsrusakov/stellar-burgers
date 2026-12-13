import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TRequestStatus, TUser, isApiError } from '@utils-types';
import {
  registerUserApi,
  loginUserApi,
  TRegisterData,
  TLoginData,
  logoutApi,
  getUserApi,
  TUserResponse
} from '@api';
import { deleteCookie, setCookie } from '../../utils/cookie';

interface TAuthState {
  isAuthenticated: boolean;
  isAuthChecked: boolean;
  loginStatus: TRequestStatus;
  loginError: string;
  registerStatus: TRequestStatus;
  registerError: string;
}

const initialState: TAuthState = {
  isAuthenticated: false,
  isAuthChecked: false,
  loginStatus: 'idle',
  loginError: '',
  registerStatus: 'idle',
  registerError: ''
};

export const login = createAsyncThunk<
  TUser,
  TLoginData,
  { rejectValue: string }
>('auth/login', async (loginData: TLoginData, { rejectWithValue }) => {
  try {
    const data = await loginUserApi(loginData);
    if (!data.success) {
      return rejectWithValue('login_user_failed');
    }
    setCookie('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);

    return data.user;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('login_user_failed');
  }
});

export const register = createAsyncThunk<
  TUser,
  TRegisterData,
  { rejectValue: string }
>('auth/register', async (registerData: TRegisterData, { rejectWithValue }) => {
  try {
    const data = await registerUserApi(registerData);

    if (!data.success) {
      return rejectWithValue('register_user_failed');
    }
    setCookie('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);

    return data.user;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('register_user_failed');
  }
});

export const logout = createAsyncThunk('auth/logout', async () => {
  await logoutApi().catch(() => {});
  deleteCookie('accessToken');
  localStorage.removeItem('refreshToken');
});

export const checkAuth = createAsyncThunk<
  TUserResponse,
  void,
  { rejectValue: string }
>('user/checkAuth', async (_, { rejectWithValue }) => {
  if (!localStorage.getItem('refreshToken')) {
    return rejectWithValue('no_refresh_token');
  }
  try {
    const data = await getUserApi();
    if (!data.success) {
      return rejectWithValue('get_user_failed');
    }
    return data;
  } catch (err) {
    if (isApiError(err)) {
      return rejectWithValue(err.message);
    }
    return rejectWithValue('get_user_failed');
  }
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthChecked: (state) => {
      state.isAuthChecked = true;
    }
  },
  extraReducers: (builder) => {
    builder
      // auth/loginUser
      .addCase(login.pending, (state) => {
        state.loginStatus = 'loading';
        state.loginError = '';
      })
      .addCase(login.fulfilled, (state) => {
        state.isAuthenticated = true;
        state.loginStatus = 'success';
        state.loginError = '';
      })
      .addCase(login.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.loginStatus = 'failed';
        state.loginError = action.payload ?? '';
      })
      // auth/registerUser
      .addCase(register.pending, (state) => {
        state.registerStatus = 'loading';
        state.registerError = '';
      })
      .addCase(register.fulfilled, (state) => {
        state.isAuthenticated = true;
        state.registerStatus = 'success';
        state.registerError = '';
        state.loginStatus = 'success';
        state.loginError = '';
      })
      .addCase(register.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.registerStatus = 'failed';
        state.registerError = action.payload ?? '';
      })
      // user/checkAuth
      .addCase(checkAuth.pending, (state) => {
        state.isAuthChecked = false;
      })
      .addCase(checkAuth.fulfilled, (state) => {
        state.isAuthenticated = true;
        state.isAuthChecked = true;
      })
      .addCase(checkAuth.rejected, (state) => {
        state.isAuthenticated = false;
        state.isAuthChecked = true;
        localStorage.removeItem('refreshToken');
        deleteCookie('accessToken');
      })
      // auth/logout
      .addCase(logout.fulfilled, () => initialState);
  }
});

export const { setAuthChecked } = authSlice.actions;

export const authReducer = authSlice.reducer;

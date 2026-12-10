import { RootState } from '@store';

export const selectForgotStatus = (state: RootState) =>
  state.password.forgotStatus;

export const selectRorgotError = (state: RootState) =>
  state.password.forgotError;

export const selectResetStatus = (state: RootState) =>
  state.password.resetStatus;

export const selectResetError = (state: RootState) => state.password.resetError;

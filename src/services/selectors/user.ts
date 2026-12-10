import { RootState } from '@store';

export const selectUser = (state: RootState) => state.user.user;

export const selectUpdateStatus = (state: RootState) => state.user.updateStatus;

export const selectUpdateError = (state: RootState) => state.user.updateError;

export const selectGetStatus = (state: RootState) => state.user.getStatus;

export const selectGetError = (state: RootState) => state.user.getError;

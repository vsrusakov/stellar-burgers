import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  burgerIngredientsReducer,
  burgerConstructorReducer,
  feedsSliceReducer,
  authReducer,
  userReducer,
  ordersReducer,
  orderBurgerReducer
} from '@slices';

import {
  TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook
} from 'react-redux';

const rootReducer = combineReducers({
  burgerIngredients: burgerIngredientsReducer,
  burgerConstructor: burgerConstructorReducer,
  feeds: feedsSliceReducer,
  auth: authReducer,
  user: userReducer,
  orders: ordersReducer,
  orderBurger: orderBurgerReducer
});

const store = configureStore({
  reducer: rootReducer,
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;

import { TConstructorIngredient, TConstructorItems } from '@utils-types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type BurgerConstructorState = TConstructorItems;

const initialState: BurgerConstructorState = { ingredients: [] };

const burgerConstructorSlice = createSlice({
  name: 'burgerConstructor',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<TConstructorIngredient>) => {
      const ingredient = action.payload;
      if (ingredient.type === 'bun') {
        state.bun = ingredient;
      } else {
        state.ingredients.push(ingredient);
      }
    },
    removeItem: (state, action: PayloadAction<{ itemId: string }>) => {
      const { itemId } = action.payload;
      state.ingredients = state.ingredients.filter(
        (item) => item.id !== itemId
      );
      if (state.bun?.id === itemId) {
        state.bun = undefined;
      }
    },
    replaceItem: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      const { from, to } = action.payload;
      state.ingredients.splice(to, 0, state.ingredients.splice(from, 1)[0]);
    },
    clearConstructor: () => initialState
  }
});

export const { addItem, removeItem, replaceItem, clearConstructor } =
  burgerConstructorSlice.actions;

export const burgerConstructorReducer = burgerConstructorSlice.reducer;

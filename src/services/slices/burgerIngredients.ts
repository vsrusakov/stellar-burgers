import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getIngredientsApi } from '../../utils/burger-api';
import { TIngredient, TRequestStatus } from '@utils-types';
import { RootState } from '@store';

interface BurgerIngredientsState {
  ingredients: TIngredient[];
  status: TRequestStatus;
  error: string | null;
}

const initialState: BurgerIngredientsState = {
  ingredients: [],
  status: 'idle',
  error: null
};

export const fetchIngredients = createAsyncThunk<
  TIngredient[],
  boolean | undefined,
  { state: RootState }
>(
  'burgerIngredients/fetchIngredients',
  async (_force, { rejectWithValue }) => {
    try {
      return await getIngredientsApi();
    } catch (err) {
      return rejectWithValue(err);
    }
  },
  {
    condition: (force, { getState }) => {
      const { ingredients, status } = getState().burgerIngredients;

      if (force) return true;
      if (status === 'loading') return false;
      if (ingredients.length > 0) return false;
      if (status === 'failed') return false;

      return true;
    }
  }
);

const burgerIngredientsSlice = createSlice({
  name: 'burgerIngredients',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.status = 'success';
        state.ingredients = action.payload;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.status = 'failed';
        state.error =
          action.error.message ?? 'Не удалось загрузить ингредиенты';
      });
  }
});

export const burgerIngredientsReducer = burgerIngredientsSlice.reducer;

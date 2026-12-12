import { TNewOrder } from '@api';

export type TIngredient = {
  _id: string;
  name: string;
  type: string;
  proteins: number;
  fat: number;
  carbohydrates: number;
  calories: number;
  price: number;
  image: string;
  image_large: string;
  image_mobile: string;
};

export type TConstructorIngredient = TIngredient & {
  id: string;
};

export type TConstructorItems = {
  bun?: TConstructorIngredient;
  ingredients: TConstructorIngredient[];
};

export type TOrder = {
  _id: string;
  status: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  number: number;
  ingredients: string[];
};

export type TOrdersData = {
  orders: TOrder[];
  total: number;
  totalToday: number;
};

export type TNewOrderData = TNewOrder & { name: string };

export type TUser = {
  email: string;
  name: string;
};

export type TTabMode = 'bun' | 'sauce' | 'main';

export type TRequestStatus = 'idle' | 'loading' | 'success' | 'failed';

export type TApiError = {
  success: false;
  message: string;
};

export function isApiError(err: unknown): err is TApiError {
  return (
    typeof err === 'object' &&
    err !== null &&
    'success' in err &&
    (err as any).success === false &&
    'message' in err &&
    typeof (err as any).message === 'string'
  );
}

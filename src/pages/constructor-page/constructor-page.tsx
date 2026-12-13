import { useDispatch, useSelector } from '../../services/store';
import {
  selectIngredients,
  selectIngredientsLoadingStatus,
  selectIngredientsError
} from '@selectors';

import { FC } from 'react';
import { ConstructorPageUI } from '@ui-pages';
import { Preloader, ErrorInfoUI } from '@ui';

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();

  const loadingStatus = useSelector(selectIngredientsLoadingStatus);
  const ingredients = useSelector(selectIngredients);
  const error = useSelector(selectIngredientsError);

  if (loadingStatus === 'loading') {
    return <Preloader />;
  }

  if (error && loadingStatus === 'failed') {
    return <ErrorInfoUI>{error}</ErrorInfoUI>;
  }

  if (ingredients.length === 0 && loadingStatus === 'success') {
    return <ErrorInfoUI>Нет игредиентов</ErrorInfoUI>;
  }

  return <ConstructorPageUI />;
};

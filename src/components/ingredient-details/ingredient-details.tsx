import { FC, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Preloader } from '../ui/preloader';
import { IngredientDetailsUI } from '../ui/ingredient-details';
import { useSelector, useDispatch } from '../../services/store';
import { selectIngredients } from '@selectors';
import { fetchIngredients } from '@slices';

export const IngredientDetails: FC = () => {
  const { id } = useParams<{ id: string }>() as { id: string };
  const dispatch = useDispatch();
  const ingredients = useSelector(selectIngredients);
  const location = useLocation();

  const isModal = Boolean(location.state?.background);

  useEffect(() => {
    if (ingredients.length === 0) {
      dispatch(fetchIngredients());
    }
  }, [dispatch, ingredients.length]);

  /** TODO: взять переменную из стора */
  const ingredientData = ingredients.find((item) => item._id === id);

  if (!ingredientData) {
    return <Preloader />;
  }

  return (
    <IngredientDetailsUI
      ingredientData={ingredientData}
      isWithTitle={!isModal}
    />
  );
};

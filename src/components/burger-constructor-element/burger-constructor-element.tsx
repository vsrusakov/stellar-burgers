import { FC, memo } from 'react';
import { BurgerConstructorElementUI } from '@ui';
import { BurgerConstructorElementProps } from './type';
import { useDispatch } from '@store';
import { removeItem, replaceItem } from '@slices';

export const BurgerConstructorElement: FC<BurgerConstructorElementProps> = memo(
  ({ ingredient, index, totalItems }) => {
    const dispatcher = useDispatch();

    const handleMoveDown = () => {
      dispatcher(replaceItem({ from: index, to: index + 1 }));
    };

    const handleMoveUp = () => {
      dispatcher(replaceItem({ from: index, to: index - 1 }));
    };

    const handleClose = () => {
      dispatcher(removeItem({ itemId: ingredient.id }));
    };

    return (
      <BurgerConstructorElementUI
        ingredient={ingredient}
        index={index}
        totalItems={totalItems}
        handleMoveUp={handleMoveUp}
        handleMoveDown={handleMoveDown}
        handleClose={handleClose}
      />
    );
  }
);

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { FC } from 'react';
import { useSelector } from '@store';
import { selectIsAuthChecked, selectIsAuthenticated } from '@selectors';
import { Preloader } from '@ui';

export const ProtectedRoute: FC = () => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAuthChecked = useSelector(selectIsAuthChecked);
  const location = useLocation();

  if (!isAuthChecked) {
    return <Preloader />;
  }

  if (!isAuthenticated) {
    return <Navigate to='/login' state={{ from: location }} replace />;
  }

  return <Outlet />;
};

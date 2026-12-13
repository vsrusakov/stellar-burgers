import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword
} from '@pages';
import '../../index.css';
import styles from './app.module.css';

import {
  AppHeader,
  IngredientDetails,
  Modal,
  OrderModal,
  OrderInfo,
  ProtectedRoute
} from '@components';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from '@store';
import { selectIsAuthChecked } from '@selectors';
import { useEffect } from 'react';
import { getCookie } from '../../utils/cookie';
import { checkAuth, fetchIngredients, setAuthChecked } from '@slices';

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatcher = useDispatch();
  const isAuthChecked = useSelector(selectIsAuthChecked);

  const backgroundLocation = location.state?.background;

  useEffect(() => {
    if (isAuthChecked) return;
    dispatcher(checkAuth());
  }, [dispatcher, isAuthChecked]);

  useEffect(() => {
    dispatcher(fetchIngredients());
  }, [dispatcher]);

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className={styles.app}>
      <AppHeader />
      <Routes location={backgroundLocation ?? location}>
        <Route path='/' element={<ConstructorPage />} />
        <Route path='/feed' element={<Feed />} />
        <Route path='/feed/:number' element={<OrderInfo />} />
        <Route path='/ingredients/:id' element={<IngredientDetails />} />

        <Route element={<ProtectedRoute onlyUnAuth />}>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path='/reset-password' element={<ResetPassword />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path='/profile' element={<Profile />} />
          <Route path='/profile/orders' element={<ProfileOrders />} />
          <Route path='/profile/orders/:number' element={<OrderInfo />} />
        </Route>

        <Route path='*' element={<NotFound404 />} />
      </Routes>

      {backgroundLocation && (
        <Routes>
          <Route
            path='/ingredients/:id'
            element={
              <Modal title={'Детали ингредиента'} onClose={handleClose}>
                <IngredientDetails />
              </Modal>
            }
          />
          <Route
            path='/feed/:number'
            element={
              <OrderModal onClose={handleClose}>
                <OrderInfo />
              </OrderModal>
            }
          />
          <Route element={<ProtectedRoute />}>
            <Route
              path='/profile/orders/:number'
              element={
                <OrderModal onClose={handleClose}>
                  <OrderInfo />
                </OrderModal>
              }
            />
          </Route>
        </Routes>
      )}
    </div>
  );
};

export default App;

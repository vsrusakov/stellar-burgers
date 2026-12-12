import { FC } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ProfileMenuUI } from '@ui';
import { useDispatch } from '@store';
import { logout } from '@slices';

export const ProfileMenu: FC = () => {
  const { pathname } = useLocation();
  const dispatcher = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatcher(logout()).unwrap();
      navigate('/login');
    } catch {
      // ошибка не предполагает обработки
    }
  };

  return <ProfileMenuUI handleLogout={handleLogout} pathname={pathname} />;
};

import { FC, SyntheticEvent, useState } from 'react';
import { LoginUI } from '@ui-pages';
import { selectLoginError } from '@selectors';
import { useSelector, useDispatch } from '@store';
import { login } from '@slices';
import { useLocation, useNavigate } from 'react-router-dom';

export const Login: FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatcher = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const loginError = useSelector(selectLoginError);

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    try {
      await dispatcher(login({ email, password })).unwrap();

      const from = location.state?.from || { pathname: '/' };
      navigate(from, { replace: true });
    } catch {
      // ошибка уже в сторе
    }
  };

  return (
    <LoginUI
      errorText={loginError}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};

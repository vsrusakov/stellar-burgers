import { FC, SyntheticEvent, useState } from 'react';
import { useSelector, useDispatch } from '@store';
import { RegisterUI } from '@ui-pages';
import { selectRegisterError } from '@selectors';
import { register } from '@slices';
import { useLocation, useNavigate } from 'react-router-dom';

export const Register: FC = () => {
  const dispatcher = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const errorText = useSelector(selectRegisterError);

  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    try {
      await dispatcher(
        register({
          email: email,
          name: userName,
          password: password
        })
      ).unwrap();
      const from = location.state?.from?.pathname ?? '/';
      navigate(from, { replace: true });
    } catch {
      // ошибка уже в сторе
    }
  };

  return (
    <RegisterUI
      errorText={errorText}
      email={email}
      userName={userName}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      setUserName={setUserName}
      handleSubmit={handleSubmit}
    />
  );
};

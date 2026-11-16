
import type { FC } from 'react';

type LoginProps = {
  onAuthenticated: (token: string) => void;
};

const Login: FC<LoginProps> = () => {
  return (
    <>
      <h1>Login</h1>
    </>
  );
};

export default Login;
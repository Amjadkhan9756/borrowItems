

import type { FC } from 'react';

type RegisterProps = {
  onAuthenticated: (token: string) => void;
};

const Register: FC<RegisterProps> = () => {
  return (
    <>
      <h1>register</h1>
    </>
  );
};

export default Register;
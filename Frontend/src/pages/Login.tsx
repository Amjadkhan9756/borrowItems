
import axios from 'axios';
import { useState, type FC } from 'react';

type LoginProps = {
  onAuthenticated: (token: string) => void;
};

interface User {
  email: string;
  password: string;
}

const Login: FC<LoginProps> = ({ onAuthenticated }) => {




  return (
    <>
      <div>
        <form >





        </form>
      </div>
    </>
  );
};

export default Login;

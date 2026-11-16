
import axios from 'axios';
import { useState, type FC } from 'react';

type RegisterProps = {
  onAuthenticated: (token: string) => void;
};

interface User {
  name: string;
  email: string;
  password: string;
  number: string;
}

const Register: FC<RegisterProps> = ({ onAuthenticated }) => {



  const formHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  
    try {
    } catch (error) {
      
    }
  };

  return (
    <>
      <div>
        <form >

        </form>
      </div>
    </>
  );
};

export default Register;

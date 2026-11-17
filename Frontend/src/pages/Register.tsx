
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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [number, setNumber] = useState('');

  const formHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('number', number);

    try {
      const res = await axios.post(
        'http://localhost:3000/auth/api/register',
        formData
      );

      onAuthenticated(res.data.token);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <form onSubmit={formHandler}>
          <input
            type='text'
            placeholder='Enter the name '
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type='email'
            placeholder='Enter the email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type='password'
            placeholder='entert the password '
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type='number'
            placeholder='enter the number '
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />

          <button type='submit'>submit</button>
        </form>
      </div>
    </>
  );
};

export default Register;

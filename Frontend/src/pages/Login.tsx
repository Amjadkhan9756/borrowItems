
import axios from 'axios';
import { use, useState, type FC } from 'react';

type LoginProps = {
  onAuthenticated: (token: string) => void;
};

interface User {
  email: string;
  password: string;
}

const Login: FC<LoginProps> = ({ onAuthenticated }) => {
  const [email, setEmail] = useState(" ");
  const [password, setPassword] = useState('');

  const formHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    try {
      const res = await axios.post("http://localhost:3000/auth/api/login", formData);

      onAuthenticated(res.data.token);

    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <h1>hello </h1>
      <div>
        <form onSubmit={formHandler}>
          <input type='email'
            placeholder='enter the existing email'
            value={email}
            onChange={(e) => setEmail(e.target.value)} />

          <input type='password'
            placeholder='enter the correct password'
            value={password}
            onChange={(e) => setPassword(e.target.value)} />

          <button type='submit'>submit</button>
        </form>
      </div>
    </>
  );
};

export default Login;

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import './Login.css';

export default function Login() {
  const [userModel, setUserModel] = useState({ email: '', password: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setUserModel({ ...userModel, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    login(userModel)
      .then(() => navigate('/'))
      .catch(() => setErrorMessage('Wrong email or password'));
  }

  return (
    <div className="container">
      <section id="login">
        <div className="form__block">
          <h2 className="form__title">Login</h2>
          <form onSubmit={handleSubmit} className="login__form">
            <div className="form-group">
              <input
                className="input input__username"
                name="email"
                value={userModel.email}
                onChange={handleChange}
                required
                type="text"
                placeholder="Email"
              />
            </div>
            <div className="form-group">
              <input
                className="input input__password"
                name="password"
                value={userModel.password}
                onChange={handleChange}
                required
                type="password"
                placeholder="Password"
              />
            </div>
            <button className="form__btn" type="submit">Login</button>
            {errorMessage && <div className="error-message">{errorMessage}</div>}
            <div className="register-link">
              Don't have an account? <Link to="/register">Register</Link>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
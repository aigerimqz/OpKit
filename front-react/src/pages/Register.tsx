import { useState, type ChangeEvent, type FormEvent, type FocusEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';
import './Register.css';

interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
}

const initialForm: RegisterForm = { email: '', password: '', confirmPassword: '' };

export default function Register() {
  const [form, setForm] = useState<RegisterForm>(initialForm);
  const [touched, setTouched] = useState<Partial<Record<keyof RegisterForm, boolean>>>({});
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    setTouched({ ...touched, [e.target.name]: true });
  }

  function isFieldInvalid(name: keyof RegisterForm): boolean {
    if (name === 'email') return !/^\S+@\S+\.\S+$/.test(form.email);
    if (name === 'password') return form.password.length < 6;
    return false;
  }

  function isFormInvalid(): boolean {
    return isFieldInvalid('email') || isFieldInvalid('password') || form.password !== form.confirmPassword;
  }

  function getErrorMessage(err: any): string {
    return err?.response?.data?.message || 'Registration failed. Please try again.';
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isFormInvalid()) {
      setTouched({ email: true, password: true, confirmPassword: true });
      return;
    }
    setIsLoading(true);
    setErrorMessage('');

    register({ email: form.email, password: form.password })
      .then(() => navigate('/login'))
      .catch((err) => setErrorMessage(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }

  return (
    <div className="container">
      <section className="register">
        <div className="form__block">
          <div className="register__info">
            <h2 className="register__h2">Welcome to Opkit</h2>
            <img className="register__img" src="/welcome.png" alt="" />
            
          </div>

          <form className="register__form" onSubmit={handleSubmit}>
            <div className="form__title"><h2>Create Account</h2></div>

            <div className="form-group">
              <input className="input" type="email" name="email" placeholder="email"
                value={form.email} onChange={handleChange} onBlur={handleBlur} />
              {touched.email && isFieldInvalid('email') && (
                <div className="error">Please enter a valid email</div>
              )}
            </div>

            <div className="form-group">
              <input className="input" type="password" name="password" placeholder="password"
                value={form.password} onChange={handleChange} onBlur={handleBlur} />
              {touched.password && isFieldInvalid('password') && (
                <div className="error">Password must be at least 6 characters</div>
              )}
            </div>

            <div className="form-group">
              <input className="input" type="password" name="confirmPassword" placeholder="confirm password"
                value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur} />
            </div>

            {errorMessage && <div className="error-message">{errorMessage}</div>}

            <button type="submit" disabled={isFormInvalid() || isLoading} className="register-btn">
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>

            <p className="login-link">
              Already have an account? <Link to="/login">Sign In</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
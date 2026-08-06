import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, logout } from '../services/authService';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="container">
      <div className="header">
        <Link className="title__nav" to="/">
          <img src="/icon1.png" className="icon__nav" alt="" /> Opkit
        </Link>
        {!isLoggedIn() ? (
          <Link className="btn__nav" to="/login">Login</Link>
        ) : (
          <button onClick={handleLogout} className="btn__nav">Log Out</button>
        )}
      </div>
    </div>
  );
}
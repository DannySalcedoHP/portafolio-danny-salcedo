import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        <span className="logo-icon">◈</span>
        <span>Dan</span>
      </Link>

      <nav className="navbar-links">
        <a href="/#home" className="active">#home</a>
        <a href="/#works">#works</a>
        <a href="/#sobre-mi">#sobre-mi</a>
        <a href="/#contact">#contactos</a>

        <div className="navbar-auth">
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/register" className="register-link">Register</Link>
        </div>

        <button className="language-button">EN⌄</button>
      </nav>
    </header>
  );
}

export default Navbar;
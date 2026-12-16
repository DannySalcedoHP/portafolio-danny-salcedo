
import '../styles/Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        <span className="logo-icon">◈</span>
        <span>Dan</span>
      </a>

      <nav className="navbar-links">
        <a href="#home" className="active">#home</a>
        <a href="#works">#works</a>
        <a href="#about">#sobre-mi</a>
        <a href="#contact">#contactos</a>
        <button className="language-button">EN⌄</button>
      </nav>
    </header>
  );
}

export default Navbar;

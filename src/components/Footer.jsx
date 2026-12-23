
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-content" id="contactos">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">Dan</a>
            <p>Desarrollador de software en formación.</p>
          </div>

          <div className="footer-contact">
            <h3>¿Trabajamos juntos?</h3>
            <p>
              Estoy abierto a nuevas ideas, proyectos y oportunidades.
            </p>
            <a href="https://github.com/DannySalcedoHP"
              target="_blank"
              rel="noreferrer">
              Visita mi GitHub ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Danny Salcedo. Todos los derechos reservados.</p>

          <div className="footer-links">
            <a href="#home">Inicio</a>
            <a href="#works">Proyectos</a>
            <a href="#sobre-mi">Sobre mí</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

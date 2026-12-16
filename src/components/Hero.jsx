
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-socials">
        <span className="social-line"></span>
        <a href="#" aria-label="GitHub">GH</a>
        <a href="#" aria-label="LinkedIn">IN</a>
        <a href="#" aria-label="Instagram">IG</a>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Estudiante de <span>Desarrollo de software</span> apasionado por la
            <span> tecnologia</span> y la <span> inovacion</span>
          </h1>

          <p>
           Creo soluciones digitales modernas, funcionales y adaptables, combinando tecnología y creatividad.
          </p>

          <a href="#contact" className="hero-button">
            Contactame
          </a>
        </div>

        <div className="hero-visual">
          <div className="hero-shape shape-one"></div>
          <div className="hero-shape shape-two"></div>
          <div className="hero-shape shape-three"></div>

          <div className="hero-decoration">
            <span>✦</span>
            <span>✧</span>
          </div>

          <div className="hero-status">
            <span className="status-square"></span>
            Currently working on <strong>Portfolio</strong>
          </div>
        </div>
      </div>

      <div className="hero-quote">
        <p>Que tu corazon sea tu llave guia</p>
        <span>- Kingdom Hearts</span>
      </div>
    </section>
  );
}

export default Hero;

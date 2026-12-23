
import '../styles/About.css';

function About() {
  const skills = ['HTML', 'CSS', 'Java', 'PostgreSQL'];

  return (
    <section className="about section-container" id="sobre-mi">
      <div className="section-heading">
        <h2><span>/</span>about-me</h2>
        <p>Conoce un poco más sobre mí.</p>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>¡Hola! Soy Danny.</h3>

          <p>
            Soy estudiante de Desarrollo de Software, interesado en
            crear experiencias digitales que combinen creatividad,
            funcionalidad y tecnología.
          </p>

          <p>
            Me gusta transformar ideas en soluciones prácticas,
            explorar nuevas herramientas y desarrollar proyectos
            que aporten valor a las personas.
          </p>

          <p>
            Mi enfoque combina el pensamiento lógico con la creatividad
            para construir interfaces modernas y soluciones eficientes.
          </p>
        </div>

        <div className="about-skills">
          <h3>Mis conocimientos</h3>

          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <div className="about-note">
            <span className="note-symbol">✦</span>
            <p>
              Siempre aprendiendo, experimentando y buscando nuevos
              retos para seguir creciendo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;


import '../styles/Projects.css';

const projects = [
  {
    number: '01',
    name: 'SmartVet',
    description:
      'Sistema de gestión veterinaria enfocado en facilitar la administración de información y servicios mediante una aplicación web.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Swagger'],
    status: 'En desarrollo',
  },
  {
    number: '02',
    name: 'Zenit',
    description:
      'Desarrollo de una interfaz web adaptable, con una estructura visual moderna y una experiencia de navegación responsive.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    status: 'En desarrollo',
  },
  {
    number: '03',
    name: 'GeekVerse',
    description:
      'Proyecto web de temática geek y anime, desarrollado con componentes reutilizables y React.',
    technologies: ['React', 'CSS', 'JavaScript'],
    status: 'En desarrollo',
  },
];

function Projects() {
  return (
    <section className="projects section-container" id="works">
      <div className="section-heading">
        <h2><span>/</span>projects</h2>
        <p>Algunos proyectos en los que he trabajado.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-number">{project.number}</div>

            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-bottom">
              <span className="project-status">
                <span className="status-dot"></span>
                {project.status}
              </span>
              <span className="project-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

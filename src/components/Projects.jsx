import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="section-body project-list">
        {projects.map((project) => (
          <article key={project.name} className="project">
            <h3>
              <a href={`/projects/${project.slug}`}>{project.name}</a>
            </h3>
            <p className="project-period">{project.period}</p>
            <p className="project-description">{project.description}</p>
            <ul className="tag-row">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
            <a className="text-link" href={`/projects/${project.slug}`}>
              {project.site
                ? "See it live"
                : project.demo
                  ? "Try it"
                  : "Read more"}
              <span className="visually-hidden">: {project.name}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

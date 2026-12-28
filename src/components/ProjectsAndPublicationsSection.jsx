import { publications } from "../content/publications.js";
import { projects } from "../content/projects.js";
import { ArrowUpRight } from "./Icons.jsx";

export default function ProjectsAndPublicationsSection() {
  const linkedProjects = projects
    .map((project) => {
      const href = project.links?.demo || project.links?.github || "";
      return { ...project, href };
    })
    .filter((project) => Boolean(project.href));

  return (
    <section className="home-section" id="projects" aria-labelledby="projects-title">
      <div className="home-section__head">
        <h2 className="home-section__title" id="projects-title">
          Projects &amp; Publications
        </h2>
      </div>

      <ul className="index-list">
        {publications.map((item) => (
          <li key={item.href} className="index-item">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="index-row"
            >
              <div className="index-row__main">
                <div className="index-row__heading">
                  <span className="index-row__title">{item.title}</span>
                  {item.badge ? <span className="index-row__badge">{item.badge}</span> : null}
                </div>
                {item.summary ? (
                  <p className="index-row__summary index-row__summary--full">{item.summary}</p>
                ) : null}
              </div>
              <div className="index-row__aside">
                {item.dateLabel ? (
                  <span className="index-row__date num">{item.dateLabel}</span>
                ) : null}
                <ArrowUpRight />
              </div>
            </a>
          </li>
        ))}

        {linkedProjects.map((project) => (
          <li key={project.title} className="index-item">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="index-row"
            >
              <div className="index-row__main">
                <div className="index-row__heading">
                  <span className="index-row__title">{project.title}</span>
                  {project.kind ? <span className="index-row__badge">{project.kind}</span> : null}
                </div>
                {project.description ? (
                  <p className="index-row__summary">{project.description}</p>
                ) : null}
                {project.tags?.length ? (
                  <ul className="index-row__tags" aria-label={`${project.title} tags`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="index-row__aside">
                <ArrowUpRight />
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

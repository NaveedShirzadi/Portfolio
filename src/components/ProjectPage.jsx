import { useEffect } from "react";
import { projects } from "../data";
import Puzzle from "../demos/Puzzle";
import Scheduler from "../demos/Scheduler";
import ArrayListDemo from "../demos/ArrayListDemo";
import puzzleCode from "../code/puzzle.c?raw";
import arrayListCode from "../code/CSArrayList.java?raw";

const demos = {
  puzzle: { title: "Play it", Demo: Puzzle },
  scheduler: { title: "Try the scheduler", Demo: Scheduler },
  arrayList: { title: "Try it", Demo: ArrayListDemo },
};

const code = {
  "puzzle.c": puzzleCode,
  "CSArrayList.java": arrayListCode,
};

export default function ProjectPage({ slug }) {
  const at = projects.findIndex((project) => project.slug === slug);
  const project = projects[at];

  useEffect(() => {
    if (project) document.title = `${project.name} | Naveed Shirzadi`;
  }, [project]);

  if (!project) {
    return (
      <div className="page">
        <h1>That project isn't here</h1>
        <a className="text-link" href="/#projects">
          See all projects
        </a>
      </div>
    );
  }

  const next = projects[(at + 1) % projects.length];
  const { title, Demo } = demos[project.demo] ?? {};

  return (
    <article className="page">
      <a className="text-link" href="/#projects">
        All projects
      </a>
      <header className="page-head">
        <h1>{project.name}</h1>
        <p className="project-period">{project.period}</p>
        <p className="page-lede">{project.description}</p>
        <ul className="tag-row">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </header>

      {project.site && (
        <section className="page-part">
          <h2>Use the live site</h2>
          <iframe
            className="site-frame"
            src={project.site}
            title={`${project.name}, live`}
            loading="lazy"
          />
          <a
            className="text-link"
            href={project.site}
            target="_blank"
            rel="noreferrer"
          >
            Open it full size
          </a>
        </section>
      )}

      {Demo && (
        <section className="page-part">
          <h2>{title}</h2>
          <Demo />
        </section>
      )}

      {project.highlights.length > 0 && (
        <section className="page-part">
          <h2>What I did</h2>
          <ul className="highlight-list">
            {project.highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      )}

      {project.steps && (
        <section className="page-part">
          <h2>{project.stepsTitle ?? "How it works"}</h2>
          <dl className="step-list">
            {project.steps.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {project.story?.map(({ title: heading, text }) => (
        <section key={heading} className="page-part story">
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}

      {project.code && (
        <section className="page-part">
          <h2>The code</h2>
          <details className="code">
            <summary>Read {project.code}</summary>
            <pre tabIndex={0}>
              <code>{code[project.code]}</code>
            </pre>
          </details>
        </section>
      )}

      <a className="next-project" href={`/projects/${next.slug}`}>
        <span>Next project</span>
        {next.name}
      </a>
    </article>
  );
}

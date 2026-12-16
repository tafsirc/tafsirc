import Link from "next/link";
import { featuredProjects, type Project } from "@/data/projects";

export function ProjectList({
  items,
  expanded = false,
}: {
  items: Project[];
  expanded?: boolean;
}) {
  return (
    <div className="systems">
      {items.map((project, i) => (
        <article className="system" key={project.slug}>
          <span className="index">{String(i + 1).padStart(2, "0")}</span>
          <h3>
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p>{project.description}</p>
          <div className="stack">{project.technologies.join(" · ")}</div>
          <details open={expanded}>
            <summary>Key features</summary>
            <ul className="experience-points">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </details>
          <div className="flex flex-wrap gap-5 text-sm text-primary">
            <Link href={`/projects/${project.slug}`}>Case study →</Link>
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer">
                Live demo ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Projects() {
  return (
    <section className="wrap content selected" id="projects">
      <h2>Selected work</h2>
      <ProjectList items={featuredProjects} />
      <Link href="/projects" className="inline-link mt-10 inline-block">
        View all projects →
      </Link>
    </section>
  );
}

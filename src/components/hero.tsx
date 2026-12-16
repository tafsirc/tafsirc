import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <h1>Hey, I’m Tafsir.</h1>
        <p className="positioning">
          applied AI, backends, and distributed systems.
        </p>
        <p className="hero-copy">
          I’m a full-stack software engineer and solutions architect. At{" "}
          <a className="inline-link" href="/projects/standard-insights">
            Standard Insights
          </a>
          , I help researchers turn questions into surveys and survey responses
          into reports.
        </p>
        <p className="hero-copy">
          Most of my work happens behind the scenes. I build the workers that
          import survey data, the AI agents that help write questions, and the
          systems that keep a report moving when a model call fails.
        </p>
        <p className="hero-copy">
          I’ve been building software since 2022. I started with{" "}
          <a className="inline-link" href="/projects/legal-fist-exam">
            practice exams for law students
          </a>
          . Since then, I’ve worked on everything from{" "}
          <a className="inline-link" href="/projects/visual-source">
            matchday graphics for soccer clubs
          </a>{" "}
          to{" "}
          <a className="inline-link" href="/projects/kdf-corporation">
            accounting software
          </a>
          .
        </p>
        <div className="hero-links">
          <a className="text-link blue" href="#experience">
            Experience ↓
          </a>
          <a
            className="text-link"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View résumé ↗
          </a>
          <a
            className="text-link"
            href="/resume.pdf"
            download="Tafsir_Chowdhury-Software_Engineer_and_Solutions_Architect.pdf"
          >
            Download résumé
          </a>
        </div>
      </div>
      <aside className="margin-note">
        <div className="tiny-label">Currently</div>
        <p className="now-title">{siteConfig.role}</p>
        <p className="now-meta">Standard Insights · Remote / New York</p>
        <p className="note-copy">
          I split report generation into 32 background functions so a failed
          step can run again without restarting the entire report.
        </p>
        <p className="note-copy">
          Open to opportunities ·{" "}
          <a className="inline-link" href={`mailto:${siteConfig.author.email}`}>
            Email me
          </a>
        </p>
      </aside>
    </section>
  );
}

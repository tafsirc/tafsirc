import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <h1>Hey, I’m Tafsir.</h1>
        <p className="positioning">
          I turn business problems into software that scales.
        </p>
        <p className="hero-copy">
          I’m a full-stack software engineer and solutions architect
          specializing in{" "}
          <a className="inline-link" href="#projects">
            applied AI
          </a>{" "}
          and{" "}
          <a className="inline-link" href="#experience">
            backend systems
          </a>
          . I work with teams to understand where a process breaks down, then
          build the software to fix it.
        </p>
        <p className="hero-copy">
          Since 2022, I’ve built web applications for research, sports,
          staffing, e-commerce, and business operations. I work across the
          stack, from the first interface to the APIs, databases, and
          deployment.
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
          I build AI research tools that turn survey data into reports, using
          durable background jobs, idempotent data pipelines, and AI agents.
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

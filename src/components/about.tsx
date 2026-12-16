export function About() {
  return (
    <section id="about" className="wrap content how">
      <div>
        <h2>How I work</h2>
        <div className="mt-8 space-y-5">
          <div>
            <p className="dateline mb-1">Specialisation</p>
            <p className="text-foreground text-sm font-sans leading-snug">
              Multi-LLM Pipelines, Distributed Systems, Scalable APIs
            </p>
          </div>
          <div className="border-t border-border pt-4">
            <p className="dateline mb-1">Stack</p>
            <p className="text-foreground text-sm font-sans leading-snug">
              TypeScript · Node.js · Next.js · AWS · PostgreSQL · Redis
            </p>
          </div>
          <div className="border-t border-border pt-4">
            <p className="dateline mb-1">AI Tools</p>
            <p className="text-foreground text-sm font-sans leading-snug">
              OpenAI · Claude · Gemini · Vercel AI SDK · RAG · Agents
            </p>
          </div>
          <div className="border-t border-border pt-4">
            <p className="dateline mb-1">Certifications</p>
            <p className="text-foreground text-sm font-sans leading-snug">
              IBM Full Stack · Meta Back-End & Front-End · AWS Fundamentals
            </p>
          </div>
        </div>
      </div>
      <div>
        <p className="statement">
          I like to start by asking someone to walk me through a normal day at
          work.
        </p>
        <p className="how-copy">
          Take{" "}
          <a className="inline-link" href="/projects/delegends-barbershop">
            De Legends Barbershop
          </a>
          . A customer wants to book a haircut. The receptionist needs to know
          which barber is free, at which location, and what happens to that slot
          if the customer changes their plans.
        </p>
        <p className="how-copy">
          That’s where I like working across the stack. I can follow the same
          appointment from the customer’s phone to the receptionist’s calendar,
          through checkout, and into the payroll report.
        </p>
        <p className="how-copy">
          On the backend, I spend a lot of time thinking about what can go
          wrong. At Standard Insights, for example, a worker might process the
          same spreadsheet twice. I built the import so a retry won’t duplicate
          the data.
        </p>
        <p className="how-copy">
          I also contribute{" "}
          <a className="inline-link" href="#contributions">
            fixes and documentation
          </a>{" "}
          to open-source projects.
        </p>
      </div>
    </section>
  );
}

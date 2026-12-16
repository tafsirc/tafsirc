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
          I start with the business constraint. What needs to happen, who
          depends on it, and what should the system do when something fails?
        </p>
        <p className="how-copy">
          I build complete web applications with TypeScript, React, Next.js, and
          Node.js, from responsive interfaces to APIs, databases, and
          deployment. Since 2022, I have worked on examination tools, AI
          research workflows, and custom platforms that connect a customer
          experience with business operations.
        </p>
        <p className="how-copy">
          At Standard Insights, I architect multi-phase AI pipelines using
          durable Inngest functions, own distributed worker microservices across
          multiple queue types, and build REST APIs that handle real production
          load. Before that, at HJ Animation Shop, I built Aximus — an
          autonomous AI customer support platform powered by RAG and
          tool-calling agents.
        </p>
        <p className="how-copy">
          Earlier, at Legal Fist, I built and deployed an online examination
          platform with timed tests, automatic scoring, and student and admin
          dashboards. I also contribute fixes and documentation to open-source
          projects. I hold a Bachelor of Science in Computer Science from the
          University of the People (CGPA 3.67), and carry software engineering
          certifications from IBM, Meta, and AWS.
        </p>

        <div className="pull-quote mt-8">
          &ldquo;I architect systems that run when you sleep — multi-LLM
          pipelines, distributed workers, and APIs that scale without
          drama.&rdquo;
        </div>
      </div>
    </section>
  );
}

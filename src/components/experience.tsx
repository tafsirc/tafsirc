import { siteConfig } from "@/lib/site";

export function Experience() {
  const experiences = [
    {
      company: "Standard Insights",
      position: siteConfig.role,
      duration: "Oct 2024 — Present",
      location: "Remote · New York, USA",
      current: true,
      lede: "I work on a consumer research platform for global enterprises. Researchers design surveys, collect responses, and use AI to analyze the results.",
      responsibilities: [
        "Built survey and report interfaces in Next.js/React, Node.js/Express REST APIs, and MongoDB/Redis database workflows for a consumer research platform serving global enterprise clients; owned features through deployment.",
        "Architected a multi-phase, multi-LLM AI report generation pipeline, replacing one-shot API calls with 32 durable Inngest functions with retries, concurrency controls, and failure handling.",
        "Built an AI-powered Survey Builder Agent with Gemini structured output and Zod schema validation for natural-language survey management.",
        "Owned a distributed worker microservice across 10+ BullMQ/Redis queue types, including an idempotent Excel/CSV ingestion pipeline with Gemini schema analysis and S3 storage.",
        "Implemented JWT auth, RBAC, and Google OAuth2 for Google Sheets and Slack integrations.",
        "Containerized three production services with Docker and GitHub Actions CI/CD; deployed on AWS ECS and Railway and supported production troubleshooting.",
      ],
      tags: [
        "Inngest",
        "Gemini",
        "Node.js",
        "Redis",
        "AWS ECS",
        "Docker",
        "MongoDB",
      ],
    },
    {
      company: "HJ Animation Shop LTD",
      position: "Full-Stack Developer",
      duration: "Jul 2023 — Sep 2024",
      location: "Remote · Loughton, UK",
      current: false,
      lede: "At this UK creative agency, I built Aximus, an AI support agent that can look up answers and call tools. I also worked on several multi-tenant SaaS products.",
      responsibilities: [
        "Built Aximus, an autonomous AI customer support platform in Next.js and TypeScript using the Vercel AI SDK — engineered an agent with dynamic tool calling and a keyword-scoring RAG engine without an embedding API, with HMAC-SHA256 Meta webhook validation and atomic database idempotency locks.",
        "Architected multi-tenant SaaS platforms in Next.js and Drizzle ORM, including a commission calculator that avoids floating-point errors, a custom binary JPEG/PNG metadata parser for AI portrait editing, a randomized exam engine with practical video submission grading, and the Parocia headless CMS with RSC, dynamic sitemap/JSON-LD, and UUID-hashed file storage.",
        "Integrated Better Auth with RBAC, 6-digit OTP 2FA, and session revocation; integrated SumUp and UddoktaPay v2 payment flows and serverless jsPDF routes with font-scaling for dynamic certificate generation, alongside responsive interfaces and reusable components.",
      ],
      tags: ["Next.js", "Vercel AI SDK", "RAG", "Drizzle ORM", "Better Auth"],
    },
    {
      company: "Legal Fist",
      position: "Full Stack Developer",
      duration: "Jun 2022 — Jun 2023",
      location: "Remote",
      current: false,
      lede: "I built and deployed an exam platform where law students could take timed practice tests and track their progress. Around 440 students took more than 3,000 exams.",
      responsibilities: [
        "Built an online examination platform for law students with timed exams, automatic scoring, question management, and exam-history reports.",
        "Built responsive student and admin dashboards using Next.js, React, TypeScript, and Tailwind CSS.",
        "Deployed the application on DigitalOcean and resolved issues across the frontend, backend, and server.",
      ],
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DigitalOcean"],
    },
  ];

  return (
    <section id="experience" className="wrap content experience">
      <h2>Professional Experience</h2>

      <div className="ledger">
        {experiences.map((exp) => (
          <div
            className="experience-item"
            key={`${exp.company}-${exp.position}`}
          >
            <div className="experience-head">
              <span className="role">
                {exp.company} — {exp.position}
              </span>
              <span className="date">{exp.duration}</span>
            </div>

            <div className="now-meta">
              {exp.location}
              {exp.current && <span className="index"> · Current</span>}
            </div>

            <p className="note-copy">{exp.lede}</p>

            <ul className="experience-points">
              {exp.responsibilities.map((resp) => (
                <li key={resp}>{resp}</li>
              ))}
            </ul>

            <div className="stack">{exp.tags.join(" · ")}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

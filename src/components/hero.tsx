import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Hero() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto">
      {/* Masthead top line */}
      <div className="flex items-center justify-between mb-1">
        <span className="issue-number">Vol. I &mdash; Issue No. 001</span>
        <span className="issue-number">{today}</span>
      </div>

      {/* Double rule */}
      <div className="masthead-border mb-6" />

      {/* Newspaper nameplate */}
      <div className="text-center mb-6">
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-black tracking-tight leading-none text-foreground">
          Tafsir Chowdhury
        </h1>
        <div className="emerald-rule mt-4 mb-3 max-w-xs mx-auto" />
        <p className="text-muted-foreground text-sm tracking-widest uppercase font-sans">
          {siteConfig.role}
        </p>
      </div>

      {/* Double rule */}
      <div className="border-t border-b border-foreground/20 py-[2px] mb-8">
        <div className="border-t border-foreground/20" />
      </div>

      {/* Two-column front page layout */}
      <div className="grid md:grid-cols-3 gap-px bg-border">
        {/* Lead column — bio */}
        <div className="md:col-span-2 bg-background p-6 pr-8">
          <p className="section-tag mb-3">Lead Story</p>
          <h2 className="font-serif text-2xl font-bold leading-snug text-foreground mb-4">
            Software Engineer &amp; Solutions Architect Turning Ideas into
            Production Systems
          </h2>
          <p className="drop-cap text-muted-foreground leading-relaxed text-[0.95rem]">
            Building web applications since 2022, Tafsir Chowdhury works across
            frontend interfaces, backend APIs, databases, and deployment. His
            work spans AI research tools, sports platforms, staffing,
            e-commerce, and business operations software.
          </p>
          <p className="text-muted-foreground leading-relaxed text-[0.95rem] mt-3">
            Currently serving as {siteConfig.role} at{" "}
            <span className="text-foreground font-semibold">
              Standard Insights
            </span>
            , Tafsir specialises in durable background functions, idempotent
            data pipelines, and AI agent toolchains — the quiet machinery behind
            products that scale.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="/resume.pdf"
              className={cn(
                buttonVariants(),
                "text-background font-semibold rounded-none transition-colors px-5",
              )}
              style={{ backgroundColor: "#34d399", color: "#0a0a08" }}
            >
              View Resume
            </a>
            <a
              href="/resume.pdf"
              download="Tafsir_Chowdhury-Software_Engineer_and_Solutions_Architect.pdf"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "rounded-none border-foreground/30 hover:border-foreground/60 hover:bg-foreground/5 font-semibold px-5",
              )}
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Sidebar — key facts */}
        <div className="bg-background p-6 border-l border-border">
          <p className="section-tag mb-4">Key Facts</p>
          <div className="space-y-4">
            {[
              { label: "Current Role", value: siteConfig.role },
              { label: "Employer", value: "Standard Insights, NY" },
              { label: "Experience", value: "Since 2022" },
              { label: "Degree", value: "B.Sc Computer Science" },
              { label: "GPA", value: "3.67 / 4.0" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="border-b border-border pb-3 last:border-0 last:pb-0"
              >
                <p className="dateline mb-0.5">{label}</p>
                <p className="text-foreground text-sm font-semibold font-sans">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <p className="section-tag mb-3">Status</p>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                style={{ backgroundColor: "#34d399" }}
              />
              <span className="text-sm text-muted-foreground font-sans">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom rule */}
      <div className="border-t border-foreground/20 mt-8" />
    </section>
  );
}

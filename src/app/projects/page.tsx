import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { ProjectList } from "@/components/projects";
import { projects } from "@/data/projects";
import { absoluteUrl, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: "All Projects",
  description:
    "Browse projects by Tafsir Chowdhury — Software Engineer & Solutions Architect. Production SaaS, AI platforms, and full-stack applications.",
  path: "/projects",
  keywords: ["projects", "portfolio", "SaaS", "AI platforms"],
});

export default function AllProjectsPage() {
  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Tafsir Chowdhury",
    description:
      "Production SaaS, AI platforms, and full-stack applications built by Tafsir Chowdhury.",
    url: absoluteUrl("/projects"),
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(`/projects/${project.slug}`),
      description: project.description,
    })),
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="wrap py-16">
      <JsonLd data={projectsJsonLd} />
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          &larr; Back to Home
        </Link>
      </div>
      <h1 className="text-4xl font-bold  mb-4">All Projects</h1>
      <p className=" text-muted-foreground mb-12 ">
        Production platforms and side projects — from AI-powered SaaS and
        multi-tenant dashboards to ecommerce and developer tools.
      </p>
      <ProjectList items={projects} expanded />
    </div>
  );
}

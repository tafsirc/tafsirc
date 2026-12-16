import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/projects";
import { absoluteUrl, createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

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
    <div className="container mx-auto px-4 py-16">
      <JsonLd data={projectsJsonLd} />
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          &larr; Back to Home
        </Link>
      </div>
      <h1 className="text-4xl font-bold text-center mb-4">All Projects</h1>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Production platforms and side projects — from AI-powered SaaS and
        multi-tenant dashboards to ecommerce and developer tools.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.slug} className="flex flex-col">
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="grow">
              <div className="mb-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
              <ul className="list-disc pl-5 space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-justify text-sm text-muted-foreground"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="flex justify-between gap-2">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  GitHub
                </a>
              ) : (
                <Button disabled variant="outline" size="sm">
                  GitHub
                </Button>
              )}
              <Link
                href={`/projects/${project.slug}`}
                prefetch={false}
                className={cn(
                  buttonVariants({ size: "sm", variant: "outline" }),
                )}
              >
                Project Details
              </Link>
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "sm" })}
                >
                  Live Demo
                </a>
              ) : (
                <Button disabled size="sm">
                  Live Demo
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

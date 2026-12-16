import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateLlmsTxt(): string {
  const lines: string[] = [
    `# ${siteConfig.shortTitle}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Software Engineer & Solutions Architect at Standard Insights. This site is a personal portfolio with project case studies and contact information.",
    "",
    `- Email: ${siteConfig.author.email}`,
    `- GitHub: ${siteConfig.social.github}`,
    `- LinkedIn: ${siteConfig.social.linkedin}`,
    `- Upwork: ${siteConfig.social.upwork}`,
    `- LeetCode: ${siteConfig.social.leetcode}`,
    "",
    "## Main Pages",
    "",
    `- [Home](${absoluteUrl("/")}): Portfolio homepage with about, experience, projects, skills, and contact.`,
    `- [Projects](${absoluteUrl("/projects")}): Full list of production and side projects.`,
  ];

  lines.push("", "## Projects", "");

  for (const project of projects) {
    lines.push(
      `- [${project.title}](${absoluteUrl(`/projects/${project.slug}`)}): ${project.description}`,
    );
  }

  lines.push(
    "",
    "## Optional",
    "",
    `- [Resume (PDF)](${absoluteUrl("/resume.pdf")}): Downloadable resume.`,
    `- [GitHub profile](${siteConfig.social.github}): Open-source work and contributions.`,
    `- [LinkedIn profile](${siteConfig.social.linkedin}): Professional background and experience.`,
    "",
    "## Discovery",
    "",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")}): XML sitemap for search engines.`,
    `- [robots.txt](${absoluteUrl("/robots.txt")}): Crawler access rules.`,
  );

  return `${lines.join("\n")}\n`;
}

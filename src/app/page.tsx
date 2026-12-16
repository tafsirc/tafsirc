import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import LeetCode from "@/components/leetCode";
import { ProfessionalProof } from "@/components/professional-proof";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function Home() {
  return (
    <div className="notebook">
      <Hero />
      <Experience />
      <Education />
      <Projects />
      <About />
      <ProfessionalProof />
      <LeetCode />
      <Skills />
      <Contact />
    </div>
  );
}

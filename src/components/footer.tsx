"use client";

import { Code, ExternalLink } from "lucide-react";
import { usePathname } from "next/navigation";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/socials") return null;

  const today = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="wrap footer-inner">
        <p>© {today} Tafsir Chowdhury. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {[
            {
              href: siteConfig.social.github,
              icon: GithubIcon,
              label: "GitHub",
            },
            {
              href: siteConfig.social.linkedin,
              icon: LinkedinIcon,
              label: "LinkedIn",
            },
            {
              href: siteConfig.social.upwork,
              icon: ExternalLink,
              label: "Upwork",
            },
            {
              href: siteConfig.social.leetcode,
              icon: Code,
              label: "LeetCode",
            },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon className="h-4 w-4" />
              <span className="sr-only">{label}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

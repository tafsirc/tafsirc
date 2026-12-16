"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";

const navLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "How I work" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  if (usePathname() === "/socials") return null;
  return (
    <header className="border-b">
      <div className="wrap header-inner">
        <Link href="/" className="brand">
          Tafsir Chowdhury
        </Link>
        <nav
          aria-label="Primary"
          className="hidden md:flex gap-7 ml-auto text-sm text-muted-foreground"
        >
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex gap-1">
          <ModeToggle />
          <MobileNav links={navLinks} />
        </div>
      </div>
    </header>
  );
}

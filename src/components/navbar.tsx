"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/mobile-nav";
import { ModeToggle } from "@/components/mode-toggle";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/#problem-solving", label: "Problem Solving" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  if (pathname === "/socials") return null;

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md">
      <div className="h-px bg-foreground/40" />
      <div className="h-px bg-foreground/10 mt-[2px]" />

      <div className="container flex h-12 items-center px-4 mx-auto">
        <Link
          href="/"
          prefetch={pathname !== "/"}
          className="mr-6 flex items-center group"
        >
          <span className="font-serif text-lg font-bold tracking-tight text-foreground group-hover:text-emerald-400 transition-colors">
            Tafsir C.
          </span>
        </Link>

        <nav className="items-center space-x-1 text-sm hidden md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              prefetch={!link.href.startsWith("/#")}
              className="px-3 py-1 text-muted-foreground hover:text-foreground transition-colors text-[0.7rem] tracking-widest uppercase font-sans border-r border-border/50 last:border-r-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ModeToggle />
          <MobileNav links={navLinks} />
        </div>
      </div>

      <div className="h-px bg-foreground/40" />
      <div className="h-px bg-foreground/10 mt-[2px]" />
    </header>
  );
}

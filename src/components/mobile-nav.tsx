"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

import { Button } from "@/components/ui/button";

type NavLink = {
  href: string;
  label: string;
};

export function MobileNav({ links }: { links: NavLink[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    const dialog = event.currentTarget;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      dialog.close();
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="md:hidden hover:bg-foreground/5 rounded-none"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: native dialog closes via Escape; click only dismisses the backdrop */}
      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-nav-title"
        onClick={handleBackdropClick}
        className="fixed inset-y-0 right-0 left-auto z-50 m-0 h-full max-h-none w-[280px] max-w-[85vw] overflow-y-auto rounded-none border-0 border-l border-border bg-background p-6 text-foreground shadow-lg backdrop:bg-black/80 open:animate-in open:fade-in-0 open:slide-in-from-right open:duration-500"
      >
        <h2 id="mobile-nav-title" className="sr-only">
          Site navigation
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex flex-col gap-4 mt-8">
          <div className="mb-4">
            <p className="font-serif text-xl font-bold text-foreground">
              Tafsir C.
            </p>
            <div className="h-px bg-border mt-2" />
          </div>
          <nav className="flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                onClick={() => dialogRef.current?.close()}
                className="text-[0.7rem] tracking-widest uppercase text-muted-foreground hover:text-foreground py-3 border-b border-border/50 transition-colors font-sans"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}

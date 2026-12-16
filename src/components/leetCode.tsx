"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    title: "Total Solved",
    count: 238,
    total: "800+",
    note: "Across all platforms",
  },
  {
    title: "LeetCode Easy",
    count: 70,
    total: "of 850",
    note: "Accuracy-focused",
  },
  {
    title: "LeetCode Medium",
    count: 22,
    total: "of 1790",
    note: "Consistency building",
  },
  {
    title: "Codeforces",
    count: 146,
    total: "problems",
    note: "Competitive practice",
  },
];

export default function LeetCode() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="problem-solving"
      className="py-16 max-w-5xl mx-auto px-4"
      ref={sectionRef}
    >
      <div className="section-rule">
        <span className="section-tag shrink-0">Problem Solving</span>
      </div>

      {/* Infographic header */}
      <div className="mb-8">
        <p className="font-serif text-2xl font-bold text-foreground mb-1">
          By the Numbers
        </p>
        <p className="text-muted-foreground text-sm font-sans italic">
          Competitive programming statistics — LeetCode & Codeforces.
        </p>
      </div>

      {/* Stats grid — newspaper data box style */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="bg-background p-6"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? "none" : "translateY(16px)",
              transition: `opacity 400ms ease-out ${index * 100}ms, transform 400ms ease-out ${index * 100}ms`,
            }}
          >
            {/* Emerald accent top rule */}
            <div
              className="h-[3px] w-8 mb-4"
              style={{ backgroundColor: "#34d399" }}
            />

            <p
              className="font-serif text-5xl font-black text-foreground leading-none mb-2"
              style={{
                opacity: isInView ? 1 : 0,
                transition: `opacity 500ms ease-out ${200 + index * 100}ms`,
              }}
            >
              {stat.count}
            </p>

            <p className="text-foreground text-sm font-semibold font-sans mb-1">
              {stat.title}
            </p>
            <p className="dateline">{stat.total}</p>
            <p className="text-muted-foreground text-xs font-sans italic mt-1">
              {stat.note}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-foreground/10 mt-8" />
    </section>
  );
}

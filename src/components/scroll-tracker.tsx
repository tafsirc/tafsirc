"use client";
import { useEffect, useRef } from "react";

export default function ScrollTracker() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let target = 0;
    let current = 0;
    let frame = 0;

    const tick = () => {
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.001) current = target;
      bar.style.transform = `scaleX(${current})`;
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const updateTarget = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    updateTarget();
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-1 bg-blue-500 dark:bg-blue-400 origin-left z-[60]"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

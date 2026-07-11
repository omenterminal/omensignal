"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveal wrapper. Children marked `.reveal` are only hidden once
 * this component "arms" the wrapper on mount (`reveal-armed`), so content
 * stays visible when JavaScript never runs. `in-view` is added the first
 * time the wrapper enters the viewport. All motion lives in CSS
 * (globals.css), where prefers-reduced-motion is respected.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    el.classList.add("reveal-armed");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

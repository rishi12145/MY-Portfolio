"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDevice } from "@/providers/DeviceProvider";

gsap.registerPlugin(ScrollTrigger);

export function SectionFrame({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { reducedMotion } = useDevice();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-reveal]"),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id={id}
      ref={ref}
      className={`relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div data-reveal className="mb-12 sm:mb-16 max-w-3xl">
      <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent-blue)] mb-3">
        <span className="h-[1px] w-7 bg-[var(--accent-blue)]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.16]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

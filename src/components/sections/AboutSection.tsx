"use client";

import Image from "next/image";
import { PROFILE } from "@/data/profile";
import { SectionFrame } from "@/components/layout/SectionFrame";

const PILLARS = [
  {
    title: "Computer Vision & Image Forensics",
    detail: "Unsupervised anomaly localization, Siamese metric learning, and CNN splicing detection.",
  },
  {
    title: "Remote Sensing & InSAR Pipelines",
    detail: "Multi-temporal SAR coherence analysis, modified SegFormer-B2 segmentation, and LLM diagnostics.",
  },
  {
    title: "Resilient Full-Stack Systems",
    detail: "React, Node.js, PostgreSQL Row Level Security, JWT RBAC, and real-time WebSocket architectures.",
  },
];

export function AboutSection() {
  return (
    <SectionFrame id="about">
      {/* Header + Cosmic-Themed Portrait Row aligned with lower 7/5 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-14">
        <div data-reveal className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-[var(--accent-blue)] mb-3">
            <span className="h-[1px] w-7 bg-[var(--accent-blue)]" />
            01 / About Me
          </div>
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.95rem)] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.16]">
            {PROFILE.aboutLead}
          </h2>
        </div>

        {/* Full-quality, 4:3 aspect-preserved portrait framed seamlessly in cosmic glass */}
        <div data-reveal className="lg:col-span-5">
          <div className="relative group">
            {/* Soft cosmic halo behind the frame so portrait melts into the starry backdrop */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-violet-500/20 to-cyan-500/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            />

            <div className="relative glass-panel rounded-3xl p-2 border border-blue-400/25 shadow-2xl shadow-blue-950/35 overflow-hidden">
              <div className="relative overflow-hidden rounded-2xl bg-[#040713]">
                <Image
                  src="/images/rishikesh-about.jpg"
                  alt="Rishikesh Gopal — Computer Science Undergraduate"
                  width={1024}
                  height={768}
                  unoptimized
                  priority
                  className="w-full h-auto object-contain block transition-transform duration-500 group-hover:scale-[1.015]"
                />

                {/* Subtle cosmic edge vignette & atmosphere blend without obscuring details */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-t from-[#040713]/85 via-transparent to-[#070b1a]/25"
                  style={{
                    boxShadow: "inset 0 0 28px rgba(4, 7, 19, 0.6)",
                  }}
                />

                {/* Bottom cosmic caption bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#040713]/72 backdrop-blur-md px-3.5 py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)] shrink-0" />
                    <span className="text-xs font-display font-medium text-white truncate">
                      {PROFILE.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-blue-200/90 whitespace-nowrap shrink-0">
                    IIIT Vadodara • CSE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div data-reveal className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
          {PROFILE.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div data-reveal className="lg:col-span-5 space-y-3.5">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="glass-panel rounded-2xl p-5">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}

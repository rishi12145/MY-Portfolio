"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, BadgeCheck, ExternalLink, Eye, FileCheck2, FileText, ScrollText, X } from "lucide-react";
import { CERTIFICATES } from "@/data/certifications";
import type { CertificateCategory, CertificateItem } from "@/data/types";
import { SectionFrame, SectionHeader } from "@/components/layout/SectionFrame";

const CERT_FILTERS: { id: "all" | CertificateCategory; label: string }[] = [
  { id: "all", label: `All Credentials (${CERTIFICATES.length})` },
  { id: "internship", label: "Internships" },
  { id: "certification", label: "Certifications" },
  { id: "award", label: "Awards & Authorship" },
  { id: "paper", label: "Research Papers" },
  { id: "recommendation", label: "Recommendation" },
];

function CategoryBadgeIcon({ category }: { category: CertificateCategory }) {
  switch (category) {
    case "award":
      return <Award className="h-3.5 w-3.5 text-amber-400" />;
    case "certification":
      return <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />;
    case "paper":
      return <ScrollText className="h-3.5 w-3.5 text-violet-400" />;
    case "recommendation":
      return <FileCheck2 className="h-3.5 w-3.5 text-cyan-400" />;
    case "internship":
    default:
      return <FileText className="h-3.5 w-3.5 text-blue-400" />;
  }
}

function DocumentPreviewModal({
  item,
  onClose,
}: {
  item: CertificateItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/82 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] bg-[#050814]/90">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-blue)]">
                  <CategoryBadgeIcon category={item.category} />
                  {item.categoryLabel} • {item.issuedDate}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white mt-0.5 truncate">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-slate-300 mt-0.5 truncate">
                  {item.issuer} • {item.credentialId}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close document preview"
                className="rounded-full p-2 bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#03050d]">
              {item.pdfUrl ? (
                <div className="space-y-4">
                  <iframe
                    src={`${item.pdfUrl}#view=FitH`}
                    title={item.title}
                    className="w-full h-[65vh] rounded-xl border border-white/10 bg-white"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Image
                    src={item.previewImage}
                    alt={item.title}
                    width={1100}
                    height={1400}
                    unoptimized
                    className="w-auto max-w-full max-h-[70vh] object-contain rounded-xl border border-white/10 block"
                  />
                </div>
              )}
              <p className="mt-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="px-5 sm:px-7 py-3.5 border-t border-[var(--border-subtle)] bg-[#050814]/90 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-[var(--text-muted)]">
                {item.credentialId}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {item.pdfUrl && (
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:brightness-110 transition-all"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Original PDF
                  </a>
                )}
                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 transition-all"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verify Credential
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CertificationsSection() {
  const [filter, setFilter] = useState<"all" | CertificateCategory>("all");
  const [activeDoc, setActiveDoc] = useState<CertificateItem | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === filter);
  }, [filter]);

  return (
    <SectionFrame id="certifications">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeader
          eyebrow="08 / Certifications & Credentials"
          title="Verified Certificates, Awards & Papers"
          description="Official internship completion certificates, NVIDIA DLI certification, faculty Letter of Recommendation, and authored research manuscripts."
        />

        <div data-reveal className="flex flex-wrap gap-2 lg:mb-16">
          {CERT_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-3.5 py-2 text-xs font-mono transition-all cursor-pointer border ${
                filter === f.id
                  ? "bg-blue-500/20 border-blue-400/50 text-[var(--text-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((cert) => (
          <article
            key={cert.id}
            data-reveal
            className="glass-panel rounded-3xl p-5 flex flex-col justify-between group hover:border-[var(--border-strong)] transition-all"
          >
            <div>
              {/* Full un-cropped preview frame maintaining aspect ratio */}
              <div
                onClick={() => setActiveDoc(cert)}
                className="relative w-full h-[250px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#03050d] mb-4 flex items-center justify-center p-2 cursor-pointer"
              >
                <Image
                  src={cert.previewImage}
                  alt={cert.title}
                  width={1100}
                  height={1400}
                  unoptimized
                  className="max-h-full w-auto max-w-full object-contain rounded-lg block transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent-blue)]">
                  <CategoryBadgeIcon category={cert.category} />
                  {cert.categoryLabel}
                </span>
                <span className="text-[var(--text-muted)] truncate">{cert.issuedDate}</span>
              </div>

              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mt-1.5 leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-[var(--accent-blue)] mt-1">
                {cert.issuer}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {cert.summary}
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-[var(--text-muted)] truncate max-w-[160px]" title={cert.credentialId}>
                {cert.credentialId}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDoc(cert)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  View
                </button>

                {cert.pdfUrl && (
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 border border-blue-400/35 px-3 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/25 transition-colors"
                  >
                    PDF
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                  >
                    Verify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <DocumentPreviewModal item={activeDoc} onClose={() => setActiveDoc(null)} />
    </SectionFrame>
  );
}

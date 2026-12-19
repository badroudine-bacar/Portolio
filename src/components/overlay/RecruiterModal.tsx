"use client";

import { useEffect } from "react";
import { m } from "motion/react";
import { ArrowUpRight, Mail, Printer, X } from "lucide-react";
import {
  EDUCATION_TIMELINE,
  HUD_COPY,
  Locale,
  PROFILE,
  PROJECT_NODES,
  SKILL_NODES,
} from "@/data/constellation";

interface RecruiterModalProps {
  locale: Locale;
  onClose: () => void;
  onJumpToProject: (id: string) => void;
}

export function RecruiterModal({
  locale,
  onClose,
  onJumpToProject,
}: RecruiterModalProps) {
  const t = HUD_COPY[locale].modal;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter Quick View"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
    >
      <m.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="print-cv-modal glass-drawer slim-scroll relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border p-6 shadow-2xl sm:p-8"
      >
        {/* Modal Action Bar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <span className="font-mono text-xs text-sky-300">{t.subtitle}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 font-mono text-xs font-semibold text-obsidian transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" />
              {t.printPdf}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-fg-dim hover:text-fg"
            >
              <X className="h-3.5 w-3.5" />
              {t.close}
            </button>
          </div>
        </div>

        {/* CV Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 print:border-slate-300 sm:flex-row sm:items-start">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg print:text-slate-900">
              {PROFILE.name}
            </h2>
            <p className="mt-1 font-mono text-xs text-fg-dim print:text-slate-700">
              {PROFILE.badge[locale]}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-emerald-300 print:border-slate-400 print:text-slate-800">
                {PROFILE.citizenship[locale]}
              </span>
              <span className="rounded-full border border-sky-400/35 bg-sky-400/10 px-2.5 py-0.5 text-sky-300 print:border-slate-400 print:text-slate-800">
                {PROFILE.english}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1 font-mono text-xs text-fg-dim print:text-slate-700 sm:text-right">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-fg hover:text-sky-300 print:text-slate-900 sm:justify-end"
            >
              <Mail className="h-3.5 w-3.5 print:hidden" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300"
            >
              {PROFILE.githubLabel}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300"
            >
              {PROFILE.linkedinLabel}
            </a>
          </div>
        </header>

        {/* Experience & Education */}
        <section className="mt-6">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400 print:text-slate-900">
            {t.education}
          </h3>
          <div className="mt-3 space-y-3.5">
            {EDUCATION_TIMELINE.map((item) => (
              <div
                key={item.period}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <div className="font-display text-sm font-semibold text-fg print:text-slate-900">
                    {item.degree[locale]}
                  </div>
                  <div className="font-mono text-xs text-fg-dim print:text-slate-600">
                    {item.school[locale]}
                  </div>
                  <p className="mt-0.5 text-xs text-fg-dim print:text-slate-700">
                    {item.notes[locale]}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs text-fg-faint print:text-slate-600">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Core Engineering Projects */}
        <section className="mt-7 border-t border-white/10 pt-6 print:border-slate-300">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400 print:text-slate-900">
            {t.projects}
          </h3>
          <div className="mt-3 divide-y divide-white/8 print:divide-slate-200">
            {PROJECT_NODES.map((proj) => (
              <div key={proj.id} className="py-3.5 first:pt-1 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full print:hidden"
                      style={{ backgroundColor: proj.color }}
                    />
                    <h4 className="font-display text-base font-bold text-fg print:text-slate-900">
                      {proj.title}
                    </h4>
                    <span className="font-mono text-xs text-fg-faint print:text-slate-600">
                      · {proj.role[locale]}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 font-mono text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToProject(proj.id);
                      }}
                      className="no-print cursor-pointer text-sky-300 hover:underline"
                    >
                      {locale === "en" ? "Focus in 3D" : "Voir en 3D"}
                    </button>
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-emerald-300 hover:underline print:text-slate-800"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3 print:hidden" />
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-fg-dim hover:text-fg print:text-slate-800"
                      >
                        GitHub
                        <ArrowUpRight className="h-3 w-3 print:hidden" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-fg-dim print:text-slate-700">
                  {proj.summary[locale]}
                </p>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {proj.metrics[locale].map((mStr) => (
                    <span
                      key={mStr}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[10.5px] text-fg print:border-slate-300 print:text-slate-800"
                    >
                      {mStr}
                    </span>
                  ))}
                  {proj.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-fg-dim print:text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Stack */}
        <section className="mt-7 border-t border-white/10 pt-6 print:border-slate-300">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400 print:text-slate-900">
            {t.skills}
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SKILL_NODES.map((skill) => (
              <span
                key={skill.id}
                className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-fg print:border-slate-300 print:text-slate-800"
              >
                {skill.label}
              </span>
            ))}
            {[
              "RAG & Embeddings",
              "MediaPipe",
              "React 18 / Vite",
              "LaTeX / Jinja2",
              "Supabase",
              "DVC",
              "Pytest / GitHub Actions CI",
              "C# / .NET Core",
              "TensorFlow Lite",
              "Hugging Face",
              "Cheerio",
            ].map((extra) => (
                <span
                  key={extra}
                  className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-xs text-fg-dim print:border-slate-300 print:text-slate-700"
                >
                  {extra}
                </span>
              )
            )}
          </div>
        </section>
      </m.div>
    </div>
  );
}

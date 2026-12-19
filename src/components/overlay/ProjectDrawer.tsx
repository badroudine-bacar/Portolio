"use client";

import { m } from "motion/react";
import { ArrowUpRight, RotateCcw, X } from "lucide-react";
import {
  HUD_COPY,
  Locale,
  ProjectNodeData,
} from "@/data/constellation";

interface ProjectDrawerProps {
  project: ProjectNodeData;
  locale: Locale;
  activeSkillId: string | null;
  onClose: () => void;
  onSelectSkill: (skill: string) => void;
}

export function ProjectDrawer({
  project,
  locale,
  activeSkillId,
  onClose,
  onSelectSkill,
}: ProjectDrawerProps) {
  const t = HUD_COPY[locale].drawer;

  return (
    <m.aside
      role="dialog"
      aria-label={project.title}
      initial={{ opacity: 0, x: 40, y: 24 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 40, y: 24 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className="no-print glass-drawer slim-scroll pointer-events-auto fixed inset-x-3 bottom-3 z-40 flex max-h-[72vh] flex-col overflow-y-auto rounded-2xl border p-5 shadow-2xl sm:p-6 md:inset-x-auto md:bottom-6 md:right-6 md:top-20 md:max-h-none md:w-full md:max-w-md"
    >
      {/* Top Accent Bar */}
      <div
        aria-hidden="true"
        className="mb-4 h-1 w-14 rounded-full"
        style={{
          backgroundColor: project.color,
          boxShadow: `0 0 16px ${project.color}`,
        }}
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div
            className="font-mono text-[11px] font-medium uppercase tracking-widest"
            style={{ color: project.color }}
          >
            {project.category[locale]}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-fg">
            {project.title}
          </h2>
          <p className="mt-1 font-mono text-xs text-fg-dim">
            {project.role[locale]}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close panel"
          className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-1.5 text-fg-dim transition-colors hover:border-white/25 hover:text-fg"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Summary */}
      <p className="mt-4 text-sm leading-relaxed text-fg-dim">
        {project.summary[locale]}
      </p>

      {/* Impact Metrics */}
      <div className="mt-5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-fg-faint">
          {t.metrics}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.metrics[locale].map((metric) => (
            <span
              key={metric}
              className="rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium text-fg"
              style={{
                borderColor: `${project.color}55`,
                backgroundColor: `${project.color}18`,
              }}
            >
              {metric}
            </span>
          ))}
        </div>
      </div>

      {/* System Architecture Breakdown */}
      <div className="mt-6">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-fg-faint">
          {t.architecture}
        </div>
        <ol className="relative mt-3 space-y-3 border-l border-white/10 pl-4">
          {project.architecture.map((stage) => (
            <li key={stage.step} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[10px] text-fg-faint">
                  {stage.step}
                </span>
                <span className="font-display text-sm font-semibold text-fg">
                  {stage.title[locale]}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-fg-dim">
                {stage.detail[locale]}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Connected Skills (Interactive Stack Pivot) */}
      <div className="mt-6">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-fg-faint">
          {t.connectedSkills}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.skills.map((skill) => {
            const isSkillActive = activeSkillId === skill;
            return (
              <button
                key={skill}
                type="button"
                onClick={() => onSelectSkill(skill)}
                className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                  isSkillActive
                    ? "border-sky-400 bg-sky-400/20 font-semibold text-sky-200"
                    : "border-white/12 bg-white/[0.04] text-fg-dim hover:border-white/30 hover:text-fg"
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-fg px-4 py-2 font-mono text-xs font-semibold text-obsidian transition-opacity hover:opacity-90"
          >
            {t.sourceCode}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs text-fg hover:border-white/35"
          >
            Live
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-fg-dim transition-colors hover:border-white/25 hover:text-fg"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t.resetView}
        </button>
      </div>
    </m.aside>
  );
}

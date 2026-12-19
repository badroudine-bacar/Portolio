"use client";

import { useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, X } from "lucide-react";
import {
  HUD_COPY,
  Locale,
  PROFILE,
  PROJECT_NODES,
} from "@/data/constellation";

interface FloatingHudProps {
  locale: Locale;
  onLocaleChange: (l: Locale) => void;
  selectedProjectId: string | null;
  activeSkillId: string | null;
  onSelectProject: (id: string | null) => void;
  onClearSkill: () => void;
  onOpenQuickView: () => void;
}

export function FloatingHud({
  locale,
  onLocaleChange,
  selectedProjectId,
  activeSkillId,
  onSelectProject,
  onClearSkill,
  onOpenQuickView,
}: FloatingHudProps) {
  const t = HUD_COPY[locale];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* TOP BAR */}
      <header className="flex flex-wrap items-start justify-between gap-4">
        {/* Top-Left: Identity & Subtle PFE Badge */}
        <div className="pointer-events-auto max-w-xl">
          <button
            type="button"
            onClick={() => {
              onSelectProject(null);
              onClearSkill();
            }}
            className="cursor-pointer text-left"
          >
            <h1 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
              {PROFILE.name}
            </h1>
          </button>

          <div className="glass-pill mt-2 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] text-fg-dim">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className=" leading-snug">{PROFILE.badge[locale]}</span>
          </div>
        </div>

        {/* Top-Right: [Recruiter Quick View], [Copy Email], GitHub, LinkedIn, EN/FR */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickView}
            className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-fg transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-200"
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" />
            <span>{t.quickView}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            title={PROFILE.email}
            className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-fg-dim transition-colors hover:border-white/25 hover:text-fg"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.copyEmail}</span>
              </>
            )}
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-fg-dim transition-colors hover:border-white/25 hover:text-fg"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-fg-dim transition-colors hover:border-white/25 hover:text-fg"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <div
            role="group"
            aria-label="Language"
            className="glass-pill inline-flex rounded-full p-0.5 font-mono text-[10px]"
          >
            {(["en", "fr"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onLocaleChange(l)}
                className={`cursor-pointer rounded-full px-2 py-1 transition-colors ${
                  locale === l
                    ? "bg-white/15 font-semibold text-fg"
                    : "text-fg-faint hover:text-fg-dim"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* BOTTOM-LEFT: Quick Project Selector Pills & Orbit Hint */}
      <div className="flex flex-col items-start gap-2.5">
        {/* Active Skill Filter Pill (shown when a Tier-2 Skill Node is clicked) */}
        {activeSkillId && (
          <div className="glass-pill pointer-events-auto inline-flex items-center gap-2 rounded-full border-sky-400/40 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-200">
            <span>
              {t.activeSkillFilter}: <strong>{activeSkillId}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-fg hover:bg-white/20"
            >
              <X className="h-3 w-3" />
              {t.clearFilter}
            </button>
          </div>
        )}

        {/* Quick Project Jump Pills */}
        <nav
          aria-label="Projects quick jump"
          className="pointer-events-auto flex max-w-full flex-wrap items-center gap-1.5"
        >
          {PROJECT_NODES.map((proj) => {
            const isSelected = proj.id === selectedProjectId;
            const matchesSkill = activeSkillId
              ? proj.skills.includes(activeSkillId)
              : false;

            return (
              <button
                key={proj.id}
                type="button"
                onClick={() =>
                  onSelectProject(isSelected ? null : proj.id)
                }
                className={`glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] transition-all ${
                  isSelected
                    ? "border-white/40 bg-white/15 font-semibold text-fg shadow-lg"
                    : matchesSkill
                      ? "border-sky-400/45 text-fg"
                      : activeSkillId
                        ? "opacity-45 hover:opacity-85 text-fg-dim"
                        : "text-fg-dim hover:border-white/25 hover:text-fg"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: proj.color,
                    boxShadow: `0 0 8px ${proj.color}`,
                  }}
                />
                <span>{proj.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Subtle Interactive Hint */}
        <p className="hidden font-mono text-[11px] text-fg-faint sm:block">
          {t.hint}
        </p>
      </div>
    </div>
  );
}

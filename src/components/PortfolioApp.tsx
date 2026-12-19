"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, LazyMotion, domAnimation } from "motion/react";
import { Locale, PROJECT_NODES } from "@/data/constellation";
import { FloatingHud } from "./overlay/FloatingHud";
import { ProjectDrawer } from "./overlay/ProjectDrawer";
import { RecruiterModal } from "./overlay/RecruiterModal";

const ConstellationCanvas = dynamic(
  () => import("./canvas/ConstellationCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="font-mono text-xs tracking-widest text-fg-faint animate-pulse">
          INITIALIZING LATENT SPACE...
        </div>
      </div>
    ),
  }
);

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("en");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Escape resets camera / closes drawer when Recruiter Modal isn't open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || quickViewOpen) return;
      if (selectedProjectId) {
        setSelectedProjectId(null);
      } else if (activeSkillId) {
        setActiveSkillId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProjectId, activeSkillId, quickViewOpen]);

  const handleToggleSkill = useCallback((skillId: string) => {
    setActiveSkillId((prev) => (prev === skillId ? null : skillId));
  }, []);

  const selectedProject =
    PROJECT_NODES.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <LazyMotion features={domAnimation}>
      <main className="space-backdrop relative h-screen w-screen overflow-hidden print:h-auto print:overflow-visible">
        {/* Full-Viewport 3D Latent Space Graph */}
        <div className="no-print absolute inset-0 z-10">
          <ConstellationCanvas
            locale={locale}
            selectedProjectId={selectedProjectId}
            activeSkillId={activeSkillId}
            onSelectProject={setSelectedProjectId}
            onToggleSkill={handleToggleSkill}
          />
        </div>

        {/* Minimalist Floating HUD Overlay */}
        <FloatingHud
          locale={locale}
          onLocaleChange={setLocale}
          selectedProjectId={selectedProjectId}
          activeSkillId={activeSkillId}
          onSelectProject={setSelectedProjectId}
          onClearSkill={() => setActiveSkillId(null)}
          onOpenQuickView={() => setQuickViewOpen(true)}
        />

        {/* Glassmorphic Project Inspection Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <ProjectDrawer
              key={selectedProject.id}
              project={selectedProject}
              locale={locale}
              activeSkillId={activeSkillId}
              onClose={() => setSelectedProjectId(null)}
              onSelectSkill={handleToggleSkill}
            />
          )}
        </AnimatePresence>

        {/* Printable / Scannable Recruiter Quick View Modal */}
        <AnimatePresence>
          {quickViewOpen && (
            <RecruiterModal
              locale={locale}
              onClose={() => setQuickViewOpen(false)}
              onJumpToProject={(id) => setSelectedProjectId(id)}
            />
          )}
        </AnimatePresence>
      </main>
    </LazyMotion>
  );
}

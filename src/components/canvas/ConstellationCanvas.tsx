"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Locale,
  PROJECT_NODES,
  SKILL_NODES,
} from "@/data/constellation";
import { CosmicParticles } from "./CosmicParticles";
import { SynapticLinks } from "./SynapticLinks";
import { ProjectNode } from "./ProjectNode";
import { SkillNode } from "./SkillNode";
import { CameraRig } from "./CameraRig";

export interface ConstellationCanvasProps {
  locale: Locale;
  selectedProjectId: string | null;
  activeSkillId: string | null;
  onSelectProject: (id: string | null) => void;
  onToggleSkill: (id: string) => void;
}

export default function ConstellationCanvas({
  locale,
  selectedProjectId,
  activeSkillId,
  onSelectProject,
  onToggleSkill,
}: ConstellationCanvasProps) {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);

  const selectedProject =
    PROJECT_NODES.find((p) => p.id === selectedProjectId) ?? null;

  const focusProjectId = hoveredProjectId ?? selectedProjectId;
  const focusSkillId = hoveredSkillId ?? activeSkillId;
  const hasFocus = Boolean(focusProjectId || focusSkillId);

  const focusProjectObj = focusProjectId
    ? PROJECT_NODES.find((p) => p.id === focusProjectId) ?? null
    : null;

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 1.1, 15.2], fov: 46, near: 0.1, far: 80 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onPointerMissed={() => {
        if (selectedProjectId) onSelectProject(null);
      }}
      className="h-full w-full"
    >
      <color attach="background" args={["#07090E"]} />
      <fog attach="fog" args={["#07090E", 14, 34]} />

      {/* Balanced Constellation Lighting */}
      <ambientLight intensity={0.65} />
      <pointLight position={[10, 12, 10]} intensity={1.4} color="#F8FAFC" />
      <pointLight position={[-12, -8, -6]} intensity={0.9} color="#38BDF8" />
      <pointLight position={[0, 8, -10]} intensity={0.7} color="#8B5CF6" />

      {/* Background Star / Latent Dust Field */}
      <CosmicParticles />

      {/* Glowing Synaptic Filaments */}
      <SynapticLinks
        activeProjectId={selectedProjectId}
        hoveredProjectId={hoveredProjectId}
        activeSkillId={activeSkillId}
        hoveredSkillId={hoveredSkillId}
      />

      {/* Tier 1: Core Project Nodes */}
      {PROJECT_NODES.map((proj) => {
        const isSelected = proj.id === selectedProjectId;
        const matchesSkill = focusSkillId
          ? proj.skills.includes(focusSkillId)
          : false;
        const isHighlighted =
          isSelected || proj.id === hoveredProjectId || matchesSkill;
        const isDimmed = hasFocus && !isHighlighted;

        return (
          <ProjectNode
            key={proj.id}
            project={proj}
            locale={locale}
            isSelected={isSelected}
            isHighlighted={isHighlighted}
            isDimmed={isDimmed}
            onSelect={(id) =>
              onSelectProject(selectedProjectId === id ? null : id)
            }
            onHoverChange={setHoveredProjectId}
          />
        );
      })}

      {/* Tier 2: Skill Satellite Nodes */}
      {SKILL_NODES.map((skill) => {
        const isSelected = skill.id === activeSkillId;
        const connectedToFocusProject = focusProjectObj
          ? focusProjectObj.skills.includes(skill.id)
          : false;
        const isHighlighted =
          isSelected ||
          skill.id === hoveredSkillId ||
          connectedToFocusProject;
        const isDimmed = hasFocus && !isHighlighted;

        return (
          <SkillNode
            key={skill.id}
            skill={skill}
            isSelected={isSelected}
            isHighlighted={isHighlighted}
            isDimmed={isDimmed}
            onToggleSkill={onToggleSkill}
            onHoverChange={setHoveredSkillId}
          />
        );
      })}

      {/* Smooth Damped Orbit + Node Focus Lerp */}
      <CameraRig
        selectedProject={selectedProject}
        hasActiveInteraction={Boolean(hoveredProjectId || hoveredSkillId || activeSkillId)}
      />
    </Canvas>
  );
}

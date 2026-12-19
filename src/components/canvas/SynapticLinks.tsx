"use client";

import { useMemo } from "react";
import { QuadraticBezierLine } from "@react-three/drei";
import { PROJECT_NODES, SKILL_NODES } from "@/data/constellation";

interface SynapticLinksProps {
  activeProjectId: string | null;
  hoveredProjectId: string | null;
  activeSkillId: string | null;
  hoveredSkillId: string | null;
}

interface SynapseEdge {
  key: string;
  projectId: string;
  skillId: string;
  start: [number, number, number];
  mid: [number, number, number];
  end: [number, number, number];
  color: string;
}

export function SynapticLinks({
  activeProjectId,
  hoveredProjectId,
  activeSkillId,
  hoveredSkillId,
}: SynapticLinksProps) {
  const edges = useMemo<SynapseEdge[]>(() => {
    const skillById = new Map(SKILL_NODES.map((s) => [s.id, s]));
    const list: SynapseEdge[] = [];

    for (const proj of PROJECT_NODES) {
      for (const skillName of proj.skills) {
        const skill = skillById.get(skillName);
        if (!skill) continue;

        // Gentle inward organic curve toward latent origin
        const mx = (proj.position[0] + skill.position[0]) * 0.44;
        const my = (proj.position[1] + skill.position[1]) * 0.44 + 0.25;
        const mz = (proj.position[2] + skill.position[2]) * 0.44;

        list.push({
          key: `${proj.id}::${skill.id}`,
          projectId: proj.id,
          skillId: skill.id,
          start: proj.position,
          mid: [mx, my, mz],
          end: skill.position,
          color: proj.color,
        });
      }
    }
    return list;
  }, []);

  const focusProj = hoveredProjectId ?? activeProjectId;
  const focusSkill = hoveredSkillId ?? activeSkillId;
  const hasAnyFocus = Boolean(focusProj || focusSkill);

  return (
    <group>
      {edges.map((edge) => {
        const isHighlighted =
          (focusProj && edge.projectId === focusProj) ||
          (focusSkill && edge.skillId === focusSkill);

        const opacity = !hasAnyFocus
          ? 0.24
          : isHighlighted
            ? 0.85
            : 0.045;

        const lineWidth = isHighlighted ? 1.9 : 0.95;

        return (
          <QuadraticBezierLine
            key={edge.key}
            start={edge.start}
            mid={edge.mid}
            end={edge.end}
            color={isHighlighted ? edge.color : "#64748B"}
            lineWidth={lineWidth}
            transparent
            opacity={opacity}
          />
        );
      })}
    </group>
  );
}

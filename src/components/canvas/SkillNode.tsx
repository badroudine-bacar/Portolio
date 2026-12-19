"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import * as THREE from "three";
import { SkillNodeData } from "@/data/constellation";

interface SkillNodeProps {
  skill: SkillNodeData;
  isSelected: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  onToggleSkill: (id: string) => void;
  onHoverChange: (id: string | null) => void;
}

export function SkillNode({
  skill,
  isSelected,
  isHighlighted,
  isDimmed,
  onToggleSkill,
  onHoverChange,
}: SkillNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [localHover, setLocalHover] = useState(false);

  useCursor(localHover);

  const active = isSelected || isHighlighted || localHover;
  const baseRadius = skill.isBridge ? 0.21 : 0.16;
  const glowColor = isSelected ? "#38BDF8" : skill.primaryColor;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.6;
      meshRef.current.position.y = Math.sin(t * 1.3 + skill.position[0]) * 0.06;
    }
    if (groupRef.current) {
      const target = active ? 1.28 : isDimmed ? 0.8 : 1.0;
      const s = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        target,
        1 - Math.exp(-8 * delta)
      );
      groupRef.current.scale.setScalar(s);
    }
  });

  const handleOver = () => {
    setLocalHover(true);
    onHoverChange(skill.id);
  };

  const handleOut = () => {
    setLocalHover(false);
    onHoverChange(null);
  };

  return (
    <group position={skill.position}>
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSkill(skill.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            handleOver();
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            handleOut();
          }}
        >
          <octahedronGeometry args={[baseRadius, 0]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={active ? 1.4 : isDimmed ? 0.2 : 0.65}
            roughness={0.25}
            transparent
            opacity={isDimmed ? 0.3 : 0.92}
          />
        </mesh>

        {/* Soft Particle Halo */}
        <mesh raycast={() => null}>
          <sphereGeometry args={[baseRadius * 2.1, 14, 14]} />
          <meshBasicMaterial
            color={glowColor}
            transparent
            opacity={active ? 0.24 : isDimmed ? 0.02 : 0.1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Minimalist Skill Pill */}
      <Html
        position={[0, 0.44, 0]}
        center
        distanceFactor={14}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSkill(skill.id);
          }}
          onMouseEnter={handleOver}
          onMouseLeave={handleOut}
          className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] transition-all duration-150 ${
            isSelected
              ? "border-sky-400 bg-sky-400/20 font-semibold text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.35)]"
              : active
                ? "border-white/30 bg-[#0B101D]/90 text-fg"
                : isDimmed
                  ? "border-transparent bg-transparent text-fg-faint opacity-25"
                  : "border-white/10 bg-[#090D16]/70 text-fg-dim hover:border-white/25 hover:text-fg"
          }`}
        >
          {skill.label}
        </button>
      </Html>
    </group>
  );
}

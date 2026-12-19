"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useCursor } from "@react-three/drei";
import * as THREE from "three";
import { Locale, ProjectNodeData } from "@/data/constellation";

interface ProjectNodeProps {
  project: ProjectNodeData;
  locale: Locale;
  isSelected: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  onSelect: (id: string) => void;
  onHoverChange: (id: string | null) => void;
}

export function ProjectNode({
  project,
  locale,
  isSelected,
  isHighlighted,
  isDimmed,
  onSelect,
  onHoverChange,
}: ProjectNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const [localHover, setLocalHover] = useState(false);

  useCursor(localHover);

  const emphasized = isSelected || isHighlighted || localHover;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (emphasized ? 0.85 : 0.32);
      coreRef.current.rotation.x += delta * 0.18;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.42;
      ring1Ref.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.5) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.34;
      ring2Ref.current.rotation.x = -Math.PI * 0.28;
    }
    if (groupRef.current) {
      const targetScale = isSelected ? 1.24 : emphasized ? 1.14 : isDimmed ? 0.88 : 1.0;
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 1 - Math.exp(-8 * delta));
      groupRef.current.scale.setScalar(s);
    }
  });

  const handleOver = () => {
    setLocalHover(true);
    onHoverChange(project.id);
  };

  const handleOut = () => {
    setLocalHover(false);
    onHoverChange(null);
  };

  return (
    <group position={project.position}>
      <group ref={groupRef}>
        {/* Faceted Core Icosahedron */}
        <mesh
          ref={coreRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project.id);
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
          <icosahedronGeometry args={[0.48, 1]} />
          <meshStandardMaterial
            color={project.color}
            emissive={project.color}
            emissiveIntensity={emphasized ? 1.35 : isDimmed ? 0.25 : 0.72}
            roughness={0.22}
            metalness={0.35}
            transparent
            opacity={isDimmed ? 0.35 : 0.96}
          />
        </mesh>

        {/* Soft Additive Bloom Halo */}
        <mesh raycast={() => null}>
          <sphereGeometry args={[0.88, 24, 24]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={emphasized ? 0.26 : isDimmed ? 0.04 : 0.13}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Inner Orbital Ring */}
        <mesh ref={ring1Ref} raycast={() => null}>
          <torusGeometry args={[0.82, 0.013, 12, 64]} />
          <meshBasicMaterial
            color={project.color}
            transparent
            opacity={emphasized ? 0.82 : isDimmed ? 0.1 : 0.38}
          />
        </mesh>

        {/* Outer Orbital Ring */}
        <mesh ref={ring2Ref} raycast={() => null}>
          <torusGeometry args={[1.05, 0.008, 10, 64]} />
          <meshBasicMaterial
            color="#E2E8F0"
            transparent
            opacity={emphasized ? 0.45 : isDimmed ? 0.04 : 0.16}
          />
        </mesh>
      </group>

      {/* Crisp Floating HTML Label */}
      <Html
        position={[0, 1.02, 0]}
        center
        distanceFactor={13}
        zIndexRange={[20, 0]}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project.id);
          }}
          onMouseEnter={handleOver}
          onMouseLeave={handleOut}
          className={`group flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 text-left transition-all duration-200 ${
            emphasized
              ? "border-white/35 bg-[#0B101D]/92 shadow-[0_0_24px_rgba(255,255,255,0.14)] scale-105"
              : isDimmed
                ? "border-white/5 bg-[#07090E]/55 opacity-35"
                : "border-white/14 bg-[#0B101D]/80 hover:border-white/30"
          }`}
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor: project.color,
              boxShadow: `0 0 10px ${project.color}`,
            }}
          />
          <span className="font-display text-xs font-semibold tracking-tight text-fg">
            {project.title}
          </span>
          <span className="hidden font-mono text-[10px] text-fg-dim sm:inline">
            · {project.category[locale]}
          </span>
        </button>
      </Html>
    </group>
  );
}

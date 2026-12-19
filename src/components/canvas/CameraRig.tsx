"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { ProjectNodeData } from "@/data/constellation";

interface CameraRigProps {
  selectedProject: ProjectNodeData | null;
  hasActiveInteraction: boolean;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 1.1, 15.2);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

export function CameraRig({
  selectedProject,
  hasActiveInteraction,
}: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();

  const desiredCamPos = useRef(DEFAULT_CAM_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());
  const isAnimating = useRef(false);

  useEffect(() => {
    if (selectedProject) {
      const nodeVec = new THREE.Vector3(...selectedProject.position);
      // Slight horizontal offset on wide screens so node frames cleanly beside the right-hand drawer
      const isDesktop = size.width >= 768;
      const radial = nodeVec.clone().normalize();
      if (radial.lengthSq() < 0.01) radial.set(0, 0, 1);

      const camDist = isDesktop ? 6.8 : 8.0;
      const camGoal = nodeVec
        .clone()
        .add(radial.multiplyScalar(camDist))
        .add(new THREE.Vector3(0, 0.9, 1.4));

      // Shift look-at slightly right on desktop so the node sits left-of-center
      const targetOffset = isDesktop ? new THREE.Vector3(1.15, 0, 0) : new THREE.Vector3(0, -0.45, 0);
      desiredTarget.current.copy(nodeVec).add(targetOffset);
      desiredCamPos.current.copy(camGoal);
      isAnimating.current = true;
    } else {
      desiredTarget.current.copy(DEFAULT_TARGET);
      desiredCamPos.current.copy(DEFAULT_CAM_POS);
      isAnimating.current = true;
    }
  }, [selectedProject, size.width]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isAnimating.current) {
      const step = 1 - Math.exp(-4.2 * delta);
      controls.target.lerp(desiredTarget.current, step);
      camera.position.lerp(desiredCamPos.current, step);

      const doneTarget = controls.target.distanceTo(desiredTarget.current) < 0.03;
      const doneCam = camera.position.distanceTo(desiredCamPos.current) < 0.05;
      if (doneTarget && doneCam) {
        isAnimating.current = false;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.055}
      enablePan={false}
      minDistance={5.2}
      maxDistance={23}
      minPolarAngle={Math.PI * 0.16}
      maxPolarAngle={Math.PI * 0.84}
      autoRotate={!hasActiveInteraction && !selectedProject}
      autoRotateSpeed={0.38}
      onStart={() => {
        // Yield immediately when user manually drags the orbit camera
        isAnimating.current = false;
      }}
    />
  );
}

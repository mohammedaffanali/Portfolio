"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { TOKENS } from "@/config/tokens";
import { applyGroupBlend } from "@/lib/sceneBlending";

interface AchievementTrophy3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
}

export function AchievementTrophy3D({ syncRef, reducedMotion }: AchievementTrophy3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const trophyRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.achievements;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    root.scale.setScalar(0.93 + 0.07 * w);
    if (lightARef.current) lightARef.current.intensity = 11 * w;
    if (lightBRef.current) lightBRef.current.intensity = 6 * w;

    if (trophyRef.current && !reducedMotion) {
      trophyRef.current.rotation.y += delta * 0.42;
      trophyRef.current.rotation.x = THREE.MathUtils.damp(trophyRef.current.rotation.x, -state.pointer.y * 0.12, 4, delta);
      trophyRef.current.rotation.z = THREE.MathUtils.damp(trophyRef.current.rotation.z, -state.pointer.x * 0.1, 4, delta);
      trophyRef.current.position.y = 0.25 + Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
      if (ringRef.current) ringRef.current.rotation.z -= delta * 0.25;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, -64]}>
      <pointLight ref={lightARef} position={[1.8, 2.5, 2.5]} intensity={11} distance={14} color={TOKENS.colors.amberGold} />
      <pointLight ref={lightBRef} position={[-1.8, 0.5, 1.8]} intensity={6} distance={12} color={TOKENS.colors.electricBlue} />

      <group position={[1.85, -1.05, 0]}>
        <mesh>
          <cylinderGeometry args={[1.05, 1.28, 0.26, 48]} />
          <meshStandardMaterial color={TOKENS.colors.graphiteDark} metalness={0.92} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.96, 0.015, 16, 64]} />
          <meshStandardMaterial
            color={TOKENS.colors.amberGold}
            emissive={TOKENS.colors.amberGold}
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
      </group>

      <group ref={trophyRef} position={[1.85, 0.25, 0]}>
        <mesh position={[0, -0.78, 0]}>
          <cylinderGeometry args={[0.36, 0.48, 0.28, 24]} />
          <meshStandardMaterial color={TOKENS.colors.graphiteSlate} metalness={0.95} roughness={0.16} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <cylinderGeometry args={[0.1, 0.18, 0.48, 16]} />
          <meshStandardMaterial color={TOKENS.colors.titaniumLight} metalness={0.96} roughness={0.12} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.62, 0.2, 0.78, 8]} />
          <meshStandardMaterial color={TOKENS.colors.titaniumLight} metalness={0.95} roughness={0.14} />
        </mesh>
        <mesh position={[0, 0.84, 0]}>
          <octahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color={TOKENS.colors.amberGold}
            emissive={TOKENS.colors.amberGold}
            emissiveIntensity={2.1}
            metalness={0.35}
            roughness={0.12}
            toneMapped={false}
          />
        </mesh>
        <mesh ref={ringRef} position={[0, 0.25, 0]} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[0.92, 0.016, 16, 64]} />
          <meshStandardMaterial
            color={TOKENS.colors.electricBlue}
            emissive={TOKENS.colors.electricBlue}
            emissiveIntensity={1.25}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

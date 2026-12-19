"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { applyGroupBlend } from "@/lib/sceneBlending";

interface EducationMonolith3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
}

export function EducationMonolith3D({ syncRef, reducedMotion }: EducationMonolith3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.education;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    root.scale.setScalar(0.94 + 0.06 * w);
    if (lightARef.current) lightARef.current.intensity = 11 * w;
    if (lightBRef.current) lightBRef.current.intensity = 7 * w;

    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      if (prismRef.current) {
        prismRef.current.rotation.y += delta * 0.25;
        prismRef.current.rotation.x = THREE.MathUtils.damp(prismRef.current.rotation.x, -state.pointer.y * 0.16, 4, delta);
        prismRef.current.position.y = 0.2 + Math.sin(t * 0.9) * 0.08;
      }
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.18;
      if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, -80]}>
      <pointLight ref={lightARef} position={[1.8, 2.2, 2.4]} intensity={11} distance={15} color="#818cf8" />
      <pointLight ref={lightBRef} position={[-1.8, -0.4, 2.0]} intensity={7} distance={13} color="#38bdf8" />

      <group position={[1.85, 0.15, 0]}>
        <mesh ref={prismRef}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshPhysicalMaterial
            color="#a78bfa"
            metalness={0.2}
            roughness={0.08}
            transmission={0.76}
            ior={1.52}
            thickness={0.9}
            clearcoat={1}
            transparent
            opacity={0.86}
          />
        </mesh>

        <mesh scale={0.44}>
          <dodecahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.96}
            roughness={0.14}
            emissive="#6366f1"
            emissiveIntensity={0.7}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[1.05, 0.35, 0]}>
          <torusGeometry args={[1.42, 0.014, 16, 80]} />
          <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={1.2} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-0.95, 0.45, 0.3]}>
          <torusGeometry args={[1.76, 0.01, 16, 80]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.0} transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  );
}

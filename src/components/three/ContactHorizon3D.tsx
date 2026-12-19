"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { applyGroupBlend } from "@/lib/sceneBlending";

interface ContactHorizon3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
}

export function ContactHorizon3D({ syncRef, reducedMotion }: ContactHorizon3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.contact;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    root.scale.setScalar(0.94 + 0.06 * w);
    if (lightARef.current) lightARef.current.intensity = 12 * w;
    if (lightBRef.current) lightBRef.current.intensity = 7 * w;

    if (!reducedMotion) {
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, state.pointer.x * 0.12, 3.5, delta);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, -state.pointer.y * 0.08, 3.5, delta);
      if (ringARef.current) ringARef.current.rotation.z += delta * 0.14;
      if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.1;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.1, -96]}>
      <pointLight ref={lightARef} position={[0, 1.5, 3]} intensity={12} distance={18} color="#38bdf8" />
      <pointLight ref={lightBRef} position={[0, -2, 1]} intensity={7} distance={14} color="#8b5cf6" />

      <mesh>
        <sphereGeometry args={[0.96, 48, 48]} />
        <meshPhysicalMaterial
          color="#060b18"
          metalness={0.9}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>

      <mesh ref={ringARef} rotation={[1.25, 0.18, 0]}>
        <torusGeometry args={[2.1, 0.014, 16, 100]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-1.1, 0.35, 0]}>
        <torusGeometry args={[2.85, 0.01, 16, 100]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={1.3}
          transparent
          opacity={0.7}
          toneMapped={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.35, 0]}>
        <ringGeometry args={[1.6, 5.4, 64]} />
        <meshStandardMaterial
          color="#091124"
          metalness={0.92}
          roughness={0.2}
          side={THREE.DoubleSide}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  );
}

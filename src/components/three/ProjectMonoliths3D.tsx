"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { applyGroupBlend } from "@/lib/sceneBlending";

interface ProjectMonoliths3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
  accentColor: string;
}

const PANELS: Array<{
  pos: [number, number, number];
  rot: [number, number, number];
  scale: [number, number, number];
}> = [
  { pos: [-2.8, 0.55, -2.6], rot: [0.08, 0.44, -0.04], scale: [1.18, 1.8, 0.08] },
  { pos: [2.95, -0.35, -3.1], rot: [-0.06, -0.4, 0.06], scale: [1.22, 1.88, 0.08] },
  { pos: [0.35, 1.6, -4.4], rot: [0.14, 0.14, 0], scale: [1.6, 0.9, 0.08] },
];

export function ProjectMonoliths3D({
  syncRef,
  reducedMotion,
  accentColor,
}: ProjectMonoliths3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);
  const centerRef = useRef<THREE.Mesh>(null);
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.projects;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    root.scale.setScalar(0.94 + 0.06 * w);
    if (lightARef.current) lightARef.current.intensity = 12 * w;
    if (lightBRef.current) lightBRef.current.intensity = 6 * w;

    // Subtle lateral tracking across projects local scroll progress
    const localP = syncRef.current.activeSection === "projects" ? syncRef.current.localProgress : 0.5;
    if (floatRef.current) {
      floatRef.current.position.x = THREE.MathUtils.damp(
        floatRef.current.position.x,
        (localP - 0.5) * -0.9 + (reducedMotion ? 0 : state.pointer.x * 0.18),
        3,
        delta
      );
      if (!reducedMotion) {
        floatRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.09 + state.pointer.y * 0.1;
        floatRef.current.rotation.y = THREE.MathUtils.damp(floatRef.current.rotation.y, state.pointer.x * 0.08, 4, delta);
      }
    }

    if (centerRef.current && !reducedMotion) {
      centerRef.current.rotation.y += delta * 0.28;
      centerRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, -48]}>
      <pointLight ref={lightARef} position={[0, 1.8, 2.4]} intensity={12} distance={16} color={accentColor} />
      <pointLight ref={lightBRef} position={[-3, -1.2, 0]} intensity={6} distance={12} color="#6366f1" />

      <group ref={floatRef}>
        {PANELS.map((panel, idx) => (
          <group key={idx} position={panel.pos} rotation={panel.rot}>
            <mesh scale={panel.scale}>
              <boxGeometry args={[1, 1, 1]} />
              <meshPhysicalMaterial
                color="#0c152d"
                metalness={0.4}
                roughness={0.12}
                transparent
                opacity={0.42}
                depthWrite={false}
                clearcoat={0.9}
                emissive={accentColor}
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh scale={[panel.scale[0] + 0.04, panel.scale[1] + 0.04, panel.scale[2] * 0.5]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color="#475569" metalness={0.95} roughness={0.2} wireframe />
            </mesh>
          </group>
        ))}

        <mesh ref={centerRef} position={[1.95, 0.22, 0]}>
          <boxGeometry args={[1.0, 1.0, 1.0]} />
          <meshStandardMaterial
            color="#111827"
            metalness={0.96}
            roughness={0.14}
            emissive={accentColor}
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

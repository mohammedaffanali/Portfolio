"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_CATEGORIES } from "@/data/skills";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { applyGroupBlend } from "@/lib/sceneBlending";
import type { SkillCategoryId } from "@/types/portfolio";

interface SkillConstellation3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
  activeCategory: SkillCategoryId;
  hoveredCategory: SkillCategoryId | null;
}

export function SkillConstellation3D({
  syncRef,
  reducedMotion,
  activeCategory,
  hoveredCategory,
}: SkillConstellation3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const clusterRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const focusedId = hoveredCategory ?? activeCategory;

  const activeIndex = useMemo(
    () => Math.max(0, SKILL_CATEGORIES.findIndex((c) => c.id === focusedId)),
    [focusedId]
  );

  const focusedCat = SKILL_CATEGORIES[activeIndex] ?? SKILL_CATEGORIES[0];
  const activeColor = focusedCat.accentHex;

  const nodes = useMemo(() => {
    const count = SKILL_CATEGORIES.length;
    return SKILL_CATEGORIES.map((cat, idx) => {
      const angle = (idx / count) * Math.PI * 2;
      const radius = 2.45;
      const y = idx % 2 === 0 ? 0.55 : -0.45;
      return {
        id: cat.id,
        color: cat.accentHex,
        connectedTo: cat.connectedTo,
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as [
          number,
          number,
          number
        ],
      };
    });
  }, []);

  const nodeMap = useMemo(() => {
    const map = new Map<SkillCategoryId, [number, number, number]>();
    nodes.forEach((n) => map.set(n.id, n.position));
    return map;
  }, [nodes]);

  const edges = useMemo(() => {
    const pairs: Array<{
      key: string;
      fromId: SkillCategoryId;
      toId: SkillCategoryId | "core";
      points: [[number, number, number], [number, number, number]];
    }> = [];

    for (const n of nodes) {
      pairs.push({
        key: `core-${n.id}`,
        fromId: n.id,
        toId: "core",
        points: [[0, 0, 0], n.position],
      });
      for (const target of n.connectedTo) {
        if (n.id < target) {
          const targetPos = nodeMap.get(target);
          if (targetPos) {
            pairs.push({
              key: `${n.id}-${target}`,
              fromId: n.id,
              toId: target,
              points: [n.position, targetPos],
            });
          }
        }
      }
    }
    return pairs;
  }, [nodes, nodeMap]);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.skills;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    root.scale.setScalar(0.92 + 0.08 * w);
    if (lightRef.current) lightRef.current.intensity = 12 * w;

    if (clusterRef.current) {
      const targetRotY =
        -(activeIndex / SKILL_CATEGORIES.length) * Math.PI * 2 +
        Math.PI * 0.45 +
        (reducedMotion ? 0 : state.pointer.x * 0.18);
      clusterRef.current.rotation.y = THREE.MathUtils.damp(
        clusterRef.current.rotation.y,
        targetRotY,
        reducedMotion ? 10 : 3.4,
        delta
      );
      clusterRef.current.rotation.x = THREE.MathUtils.damp(
        clusterRef.current.rotation.x,
        reducedMotion ? 0 : -state.pointer.y * 0.14,
        3.6,
        delta
      );
    }
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.x += delta * 0.25;
      coreRef.current.rotation.y += delta * 0.35;
    }
  });

  return (
    <group ref={rootRef} position={[0, 0.15, -30]}>
      <pointLight ref={lightRef} position={[1.4, 1.8, 2.5]} intensity={12} distance={15} color={activeColor} />

      <group ref={clusterRef} position={[1.55, 0.1, 0]}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.94}
            roughness={0.14}
            emissive={activeColor}
            emissiveIntensity={0.8}
          />
        </mesh>

        {edges.map((edge) => {
          const highlighted =
            edge.fromId === focusedId ||
            edge.toId === focusedId ||
            (edge.toId === "core" && edge.fromId === focusedId);
          return (
            <Line
              key={edge.key}
              points={edge.points}
              color={highlighted ? activeColor : "#334155"}
              lineWidth={highlighted ? 1.8 : 0.8}
              transparent
              opacity={highlighted ? 0.92 : 0.28}
            />
          );
        })}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.45, 0.012, 16, 96]} />
          <meshStandardMaterial
            color={activeColor}
            emissive={activeColor}
            emissiveIntensity={0.85}
            transparent
            opacity={0.42}
          />
        </mesh>

        {nodes.map((node) => {
          const isFocused = node.id === focusedId;
          const isNeighbor = focusedCat.connectedTo.includes(node.id);
          return (
            <group key={node.id} position={node.position}>
              <mesh scale={isFocused ? 1.45 : isNeighbor ? 1.12 : 0.85}>
                <octahedronGeometry args={[0.25, 0]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isFocused ? 2.4 : isNeighbor ? 1.25 : 0.5}
                  metalness={0.6}
                  roughness={0.18}
                  toneMapped={false}
                />
              </mesh>
              {isFocused && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.5, 0.014, 12, 48]} />
                  <meshStandardMaterial
                    color={node.color}
                    emissive={node.color}
                    emissiveIntensity={2}
                    toneMapped={false}
                  />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    </group>
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TOKENS } from "@/config/tokens";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";

interface NeuralStrand3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
  isCompact: boolean;
}

const RUNG_COUNT = 54;
const RING_COUNT = 16;

function createGlowTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255, 176, 46, 0.72)");
  grad.addColorStop(0.35, "rgba(56, 189, 248, 0.25)");
  grad.addColorStop(1, "rgba(6, 11, 20, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function NeuralStrand3D({
  syncRef,
  reducedMotion,
  isCompact,
}: NeuralStrand3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const rungsRef = useRef<THREE.InstancedMesh>(null);
  const ringsRef = useRef<THREE.InstancedMesh>(null);
  const halosRef = useRef<THREE.InstancedMesh>(null);

  const glowTexture = useMemo(() => createGlowTexture(), []);

  const { tubeGeoA, tubeGeoB, rungMatrices, ringMatrices, haloMatrices } =
    useMemo(() => {
      const ptsA: THREE.Vector3[] = [];
      const ptsB: THREE.Vector3[] = [];
      const steps = 120;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const z = -6 - u * 96; // Begins cleanly behind the Hero avatar (-6) down to Contact (-102)
        const angle = u * Math.PI * 9.5;
        const radius = 1.4 + Math.sin(u * Math.PI * 2) * 0.2;
        const centerX = (1 - u) * 0.65 + Math.sin(u * Math.PI * 2.5) * 0.4;
        const centerY = (1 - u) * -0.1 + Math.cos(u * Math.PI * 2) * 0.2;

        ptsA.push(
          new THREE.Vector3(
            centerX + Math.cos(angle) * radius,
            centerY + Math.sin(angle) * radius,
            z
          )
        );
        ptsB.push(
          new THREE.Vector3(
            centerX + Math.cos(angle + Math.PI) * radius,
            centerY + Math.sin(angle + Math.PI) * radius,
            z
          )
        );
      }

      const curveA = new THREE.CatmullRomCurve3(ptsA);
      const curveB = new THREE.CatmullRomCurve3(ptsB);
      const radialSegs = isCompact ? 10 : 14;
      const tubularSegs = isCompact ? 140 : 220;

      const geoA = new THREE.TubeGeometry(curveA, tubularSegs, 0.11, radialSegs, false);
      const geoB = new THREE.TubeGeometry(curveB, tubularSegs, 0.11, radialSegs, false);

      // Base-pair neural rungs connecting strand A and B
      const rMats: THREE.Matrix4[] = [];
      const dummy = new THREE.Object3D();
      const up = new THREE.Vector3(0, 1, 0);
      const dir = new THREE.Vector3();

      for (let i = 0; i < RUNG_COUNT; i++) {
        const t = (i + 0.5) / RUNG_COUNT;
        const pA = curveA.getPointAt(t);
        const pB = curveB.getPointAt(t);
        const mid = pA.clone().add(pB).multiplyScalar(0.5);
        dir.subVectors(pB, pA);
        const len = dir.length();
        dir.normalize();

        dummy.position.copy(mid);
        dummy.quaternion.setFromUnitVectors(up, dir);
        dummy.scale.set(1, len, 1);
        dummy.updateMatrix();
        rMats.push(dummy.matrix.clone());
      }

      // Glowing torus junction rings & soft halo cards on key nodes
      const ringMats: THREE.Matrix4[] = [];
      const haloMats: THREE.Matrix4[] = [];
      for (let i = 0; i < RING_COUNT; i++) {
        const t = (i + 0.6) / RING_COUNT;
        const pA = curveA.getPointAt(t);
        const pB = curveB.getPointAt(t);
        const target = i % 2 === 0 ? pA : pB;
        const tangent = (i % 2 === 0 ? curveA : curveB).getTangentAt(t).normalize();

        dummy.position.copy(target);
        dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tangent);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        ringMats.push(dummy.matrix.clone());

        dummy.position.copy(target);
        dummy.quaternion.identity();
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        haloMats.push(dummy.matrix.clone());
      }

      return {
        tubeGeoA: geoA,
        tubeGeoB: geoB,
        rungMatrices: rMats,
        ringMatrices: ringMats,
        haloMatrices: haloMats,
      };
    }, [isCompact]);

  useEffect(() => {
    if (rungsRef.current) {
      rungMatrices.forEach((m, i) => rungsRef.current!.setMatrixAt(i, m));
      rungsRef.current.instanceMatrix.needsUpdate = true;
    }
    if (ringsRef.current) {
      ringMatrices.forEach((m, i) => ringsRef.current!.setMatrixAt(i, m));
      ringsRef.current.instanceMatrix.needsUpdate = true;
    }
    if (halosRef.current) {
      haloMatrices.forEach((m, i) => halosRef.current!.setMatrixAt(i, m));
      halosRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [rungMatrices, ringMatrices, haloMatrices]);

  useEffect(() => {
    return () => {
      tubeGeoA.dispose();
      tubeGeoB.dispose();
      glowTexture?.dispose();
    };
  }, [tubeGeoA, tubeGeoB, glowTexture]);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    if (!reducedMotion) {
      const targetRotZ = state.pointer.x * 0.045;
      const targetRotX = -state.pointer.y * 0.025;
      root.rotation.z = THREE.MathUtils.damp(root.rotation.z, targetRotZ, 3.2, delta);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetRotX, 3.2, delta);
      root.position.y = Math.sin(state.clock.elapsedTime * 0.45 + syncRef.current.cameraProgress * 3) * 0.08;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Glossy Dark Obsidian Primary Strands */}
      <mesh geometry={tubeGeoA}>
        <meshStandardMaterial
          color="#0a162b"
          metalness={0.92}
          roughness={0.16}
          emissive={TOKENS.colors.iceCyan}
          emissiveIntensity={0.08}
        />
      </mesh>
      <mesh geometry={tubeGeoB}>
        <meshStandardMaterial
          color="#091326"
          metalness={0.92}
          roughness={0.16}
          emissive={TOKENS.colors.violet}
          emissiveIntensity={0.07}
        />
      </mesh>

      {/* Instanced Cross-Link Neural Rungs */}
      <instancedMesh ref={rungsRef} args={[undefined, undefined, RUNG_COUNT]}>
        <cylinderGeometry args={[0.022, 0.022, 1, 8]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.9}
          roughness={0.22}
          emissive={TOKENS.colors.iceCyan}
          emissiveIntensity={0.26}
        />
      </instancedMesh>

      {/* Instanced Glowing Junction Torus Rings (Haplo signature amber-gold + cyan) */}
      <instancedMesh ref={ringsRef} args={[undefined, undefined, RING_COUNT]}>
        <torusGeometry args={[0.21, 0.022, 12, 32]} />
        <meshStandardMaterial
          color={TOKENS.colors.amberGold}
          emissive={TOKENS.colors.amberGold}
          emissiveIntensity={1.65}
          toneMapped={false}
        />
      </instancedMesh>

      {/* Soft Radial Glow Halos */}
      {glowTexture && !isCompact && (
        <instancedMesh ref={halosRef} args={[undefined, undefined, RING_COUNT]}>
          <planeGeometry args={[1.35, 1.35]} />
          <meshBasicMaterial
            map={glowTexture}
            transparent
            opacity={0.42}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </instancedMesh>
      )}
    </group>
  );
}

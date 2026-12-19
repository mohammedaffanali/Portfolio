"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { applyGroupBlend } from "@/lib/sceneBlending";

interface HeroAvatar3DProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
  isCompact: boolean;
}

const AVATAR_TEXTURE_PATH = "/images/affan-avatar.jpg";

/**
 * Generates a radial feather alpha mask so the stylized portrait edges blend
 * seamlessly into the obsidian 3D medallion chamber with zero rectangular seams.
 */
function createRadialAlphaMask(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.34,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.76, "rgba(255,255,255,0.92)");
  grad.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function HeroAvatar3D({ syncRef, reducedMotion, isCompact }: HeroAvatar3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const podRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const avatarTexture = useTexture(AVATAR_TEXTURE_PATH);
  const alphaMask = useMemo(() => createRadialAlphaMask(), []);

  useEffect(() => {
    avatarTexture.colorSpace = THREE.SRGBColorSpace;
    avatarTexture.needsUpdate = true;
  }, [avatarTexture]);

  useEffect(() => {
    return () => {
      alphaMask?.dispose();
    };
  }, [alphaMask]);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const w = syncRef.current.sectionWeights.hero;
    applyGroupBlend(root, w);
    if (!root.visible) return;

    const t = state.clock.elapsedTime;
    const baseScale = isCompact ? 0.62 : 1.05;
    const s = baseScale * (0.94 + 0.06 * w);
    root.scale.setScalar(s);

    const targetX = isCompact ? 0.0 : 2.15;
    const targetY = isCompact ? 1.48 : -0.02;
    const targetZ = isCompact ? -2.6 : 0.1;

    root.position.set(
      targetX,
      targetY + (reducedMotion ? 0 : Math.sin(t * 1.1) * 0.065),
      targetZ - (1 - w) * 0.6
    );

    if (keyLightRef.current) keyLightRef.current.intensity = 12 * w;
    if (fillLightRef.current) fillLightRef.current.intensity = 5.5 * w;
    if (rimLightRef.current) rimLightRef.current.intensity = 9 * w;

    if (podRef.current && !reducedMotion) {
      const lookX = THREE.MathUtils.clamp(state.pointer.x * 0.34, -0.36, 0.36);
      const lookY = THREE.MathUtils.clamp(state.pointer.y * 0.2, -0.22, 0.22);
      podRef.current.rotation.y = THREE.MathUtils.damp(podRef.current.rotation.y, lookX - 0.12, 6, delta);
      podRef.current.rotation.x = THREE.MathUtils.damp(podRef.current.rotation.x, -lookY, 6, delta);
    }

    if (!reducedMotion) {
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, state.pointer.x * 0.15, 4.5, delta);
      root.rotation.z = THREE.MathUtils.damp(root.rotation.z, -state.pointer.x * 0.035, 4.5, delta);
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.16;
      if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.2;
      if (haloRef.current) haloRef.current.rotation.z -= delta * 0.32;
    }
  });

  return (
    <group ref={rootRef} position={[2.15, -0.02, 0.1]}>
      <pointLight ref={keyLightRef} position={[2.4, 2.4, 2.6]} intensity={15} distance={10} color="#38bdf8" />
      <pointLight ref={fillLightRef} position={[-2.2, 0.8, 2.4]} intensity={8} distance={9} color="#e0f2fe" />
      <pointLight ref={rimLightRef} position={[-2.4, -0.4, -1.8]} intensity={10} distance={9} color="#8b5cf6" />

      {/* Interactive Cursor-Tracking Stylized 3D Portrait Pod */}
      <group ref={podRef} position={[0, 0.06, 0]}>
        {/* Deep Brushed Obsidian Housing Cylinder */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.09]} castShadow receiveShadow>
          <cylinderGeometry args={[1.08, 1.12, 0.22, 64]} />
          <meshStandardMaterial color="#091020" metalness={0.92} roughness={0.2} />
        </mesh>

        {/* Outer Brushed Titanium Bezel Ring */}
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[1.08, 0.048, 24, 72]} />
          <meshStandardMaterial color="#64748b" metalness={0.96} roughness={0.14} />
        </mesh>

        {/* Inner Ice-Cyan Telemetry Rim */}
        <mesh position={[0, 0, 0.04]}>
          <torusGeometry args={[1.01, 0.014, 16, 72]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>

        {/* Obsidian Inner Backing Disc */}
        <mesh position={[0, 0, 0.01]}>
          <circleGeometry args={[1.01, 64]} />
          <meshStandardMaterial color="#04070d" metalness={0.4} roughness={0.75} />
        </mesh>

        {/* Feathered Stylized Portrait Layer */}
        <mesh position={[0, 0, 0.032]}>
          <circleGeometry args={[0.98, 64]} />
          <meshStandardMaterial
            map={avatarTexture}
            alphaMap={alphaMask ?? undefined}
            transparent
            roughness={0.34}
            metalness={0.08}
          />
        </mesh>

        {/* Smoked Sapphire Clearcoat Protective Glass Cap */}
        <mesh position={[0, 0, 0.068]}>
          <circleGeometry args={[1.0, 64]} />
          <meshPhysicalMaterial
            color="#bae6fd"
            transparent
            opacity={0.06}
            depthWrite={false}
            roughness={0.14}
            metalness={0.08}
            clearcoat={0.65}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Precision Titanium Anchor Clamps at Diagonals */}
        {[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.11, Math.sin(angle) * 1.11, 0.02]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.12, 0.055, 0.14]} />
            <meshStandardMaterial color="#1e293b" metalness={0.94} roughness={0.18} />
          </mesh>
        ))}

        {/* Architectural Collar Pedestal Accent */}
        <mesh position={[0, -1.19, 0.02]}>
          <boxGeometry args={[0.52, 0.045, 0.12]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2.1}
            toneMapped={false}
          />
        </mesh>

        {/* Top Crown Halo */}
        <mesh ref={haloRef} position={[0, 1.28, -0.02]} rotation={[Math.PI / 2.25, 0.1, 0]}>
          <torusGeometry args={[0.5, 0.013, 16, 64]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#38bdf8"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Orbital Telemetry Gyroscope Rings */}
      <mesh ref={ring1Ref} rotation={[1.15, 0.32, 0]}>
        <torusGeometry args={[1.48, 0.01, 16, 96]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} transparent opacity={0.78} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-0.95, 0.55, 0.4]}>
        <torusGeometry args={[1.78, 0.008, 16, 96]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.1} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring3Ref} rotation={[0.4, -0.8, 0]}>
        <torusGeometry args={[2.08, 0.007, 12, 96]} />
        <meshStandardMaterial color="#60a5fa" emissive="#2563eb" emissiveIntensity={0.85} transparent opacity={0.44} />
      </mesh>
    </group>
  );
}

useTexture.preload(AVATAR_TEXTURE_PATH);

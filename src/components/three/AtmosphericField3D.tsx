"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AtmosphericField3DProps {
  count: number;
  reducedMotion: boolean;
  isLight: boolean;
}

export function AtmosphericField3D({ count, reducedMotion, isLight }: AtmosphericField3DProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const blue = new THREE.Color(isLight ? "#0284c7" : "#38bdf8");
    const violet = new THREE.Color(isLight ? "#6d28d9" : "#8b5cf6");
    const ice = new THREE.Color(isLight ? "#3b82f6" : "#e0f2fe");

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so hydration/rebuilds remain crisp
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = s1 - Math.floor(s1);
      const ry = s2 - Math.floor(s2);
      const rz = s3 - Math.floor(s3);

      positions[i * 3] = (rx - 0.5) * 26;
      positions[i * 3 + 1] = (ry - 0.5) * 16;
      positions[i * 3 + 2] = 12 - rz * 124;

      const c = i % 5 === 0 ? violet : i % 3 === 0 ? blue : ice;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: isLight ? 0.048 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.34 : 0.68,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat };
  }, [count, isLight]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.z += delta * 0.012;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

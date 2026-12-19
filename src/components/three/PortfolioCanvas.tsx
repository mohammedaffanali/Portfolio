"use client";

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { SECTION_CONFIGS } from "@/config/sections";
import { TOKENS } from "@/config/tokens";
import { useScrollSync, type ScrollSyncSnapshot } from "@/context/ScrollSyncContext";
import { useTheme } from "@/context/ThemeContext";
import { useExperienceSettings } from "@/hooks/useExperienceSettings";
import { useGlobalPointer } from "@/hooks/useGlobalPointer";
import type { SkillCategoryId } from "@/types/portfolio";
import { FallbackBackdrop } from "./FallbackBackdrop";
import { AtmosphericField3D } from "./AtmosphericField3D";
import { NeuralStrand3D } from "./NeuralStrand3D";
import { HeroAvatar3D } from "./HeroAvatar3D";
import { SkillConstellation3D } from "./SkillConstellation3D";
import { ProjectMonoliths3D } from "./ProjectMonoliths3D";
import { AchievementTrophy3D } from "./AchievementTrophy3D";
import { EducationMonolith3D } from "./EducationMonolith3D";
import { ContactHorizon3D } from "./ContactHorizon3D";

interface SceneRigProps {
  syncRef: React.MutableRefObject<ScrollSyncSnapshot>;
  reducedMotion: boolean;
  isCompact: boolean;
  particleCount: number;
  activeSkillCategory: SkillCategoryId;
  hoveredSkillCategory: SkillCategoryId | null;
  activeProjectAccent: string;
  isLight: boolean;
}

function SceneRig({
  syncRef,
  reducedMotion,
  isCompact,
  particleCount,
  activeSkillCategory,
  hoveredSkillCategory,
  activeProjectAccent,
  isLight,
}: SceneRigProps) {
  const { camera } = useThree();
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const cursorRimRef = useRef<THREE.PointLight>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const pointerRef = useGlobalPointer(reducedMotion);
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const cameraRoll = useRef(0);

  const { posCurve, lookCurve } = useMemo(() => {
    const posPoints = SECTION_CONFIGS.map((cfg) =>
      new THREE.Vector3(...(isCompact ? cfg.camera.mobilePosition : cfg.camera.position))
    );
    const lookPoints = SECTION_CONFIGS.map((cfg) =>
      new THREE.Vector3(...(isCompact ? cfg.camera.mobileLookAt : cfg.camera.lookAt))
    );
    return {
      posCurve: new THREE.CatmullRomCurve3(posPoints, false, "catmullrom", 0.35),
      lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.35),
    };
  }, [isCompact]);

  // Pre-allocated vectors & colors so zero allocations occur in useFrame
  const desiredPos = useRef(new THREE.Vector3(0, 0.22, 6.8));
  const desiredLook = useRef(new THREE.Vector3(0.75, 0.05, 0));
  const currentLook = useRef(new THREE.Vector3(0.75, 0.05, 0));
  const targetColor = useRef(new THREE.Color("#bae6fd"));
  const scratchColor = useRef(new THREE.Color("#bae6fd"));
  const targetFogColor = useRef(new THREE.Color(TOKENS.colors.obsidian));
  const lastProgressRef = useRef(0);

  useFrame((state, delta) => {
    const snap = syncRef.current;
    const p = THREE.MathUtils.clamp(snap.cameraProgress, 0, 1);
    const jumpDelta = Math.abs(p - lastProgressRef.current);
    lastProgressRef.current = p;

    const rawPx = reducedMotion ? 0 : pointerRef.current.x;
    const rawPy = reducedMotion ? 0 : pointerRef.current.y;
    smoothedPointer.current.x = THREE.MathUtils.damp(smoothedPointer.current.x, rawPx, 7, delta);
    smoothedPointer.current.y = THREE.MathUtils.damp(smoothedPointer.current.y, rawPy, 7, delta);
    const px = smoothedPointer.current.x;
    const py = smoothedPointer.current.y;
    state.pointer.set(px, py);

    posCurve.getPointAt(p, desiredPos.current);
    lookCurve.getPointAt(p, desiredLook.current);

    if (!reducedMotion) {
      const parallaxScale = isCompact ? 0.42 : 1;
      desiredPos.current.x += px * 0.85 * parallaxScale;
      desiredPos.current.y += py * 0.52 * parallaxScale;
      desiredLook.current.x += px * 0.28 * parallaxScale;
      desiredLook.current.y += py * 0.16 * parallaxScale;
    }

    const dampSpeed = reducedMotion || jumpDelta > 0.25 ? 16 : 5.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredPos.current.x, dampSpeed, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredPos.current.y, dampSpeed, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredPos.current.z, dampSpeed, delta);

    currentLook.current.x = THREE.MathUtils.damp(currentLook.current.x, desiredLook.current.x, dampSpeed, delta);
    currentLook.current.y = THREE.MathUtils.damp(currentLook.current.y, desiredLook.current.y, dampSpeed, delta);
    currentLook.current.z = THREE.MathUtils.damp(currentLook.current.z, desiredLook.current.z, dampSpeed, delta);
    camera.lookAt(currentLook.current);

    // Local viewport roll tilt after lookAt keeps distant Z-sections centered
    cameraRoll.current = THREE.MathUtils.damp(
      cameraRoll.current,
      !reducedMotion ? -px * (isCompact ? 0.02 : 0.036) : 0,
      4.5,
      delta
    );
    if (Math.abs(cameraRoll.current) > 0.0001) {
      camera.rotateZ(cameraRoll.current);
    }

    // Live 3D Cursor / Touch Key + Rim Lights tracking global pointer near active look target
    if (cursorLightRef.current && !reducedMotion) {
      cursorLightRef.current.position.x = THREE.MathUtils.damp(
        cursorLightRef.current.position.x,
        currentLook.current.x + px * (isCompact ? 3.2 : 4.5),
        8,
        delta
      );
      cursorLightRef.current.position.y = THREE.MathUtils.damp(
        cursorLightRef.current.position.y,
        currentLook.current.y + py * (isCompact ? 2.2 : 3.0),
        8,
        delta
      );
      cursorLightRef.current.position.z = camera.position.z - 2.6;
    }

    if (cursorRimRef.current && !reducedMotion) {
      cursorRimRef.current.position.x = THREE.MathUtils.damp(
        cursorRimRef.current.position.x,
        currentLook.current.x - px * (isCompact ? 2.8 : 4.2),
        6,
        delta
      );
      cursorRimRef.current.position.y = THREE.MathUtils.damp(
        cursorRimRef.current.position.y,
        currentLook.current.y - py * (isCompact ? 1.8 : 2.6),
        6,
        delta
      );
      cursorRimRef.current.position.z = currentLook.current.z - 1.2;
    }

    // Weighted lighting & fog blending across active sections
    let totalW = 0;
    let amb = 0;
    let keyI = 0;
    let fNear = 0;
    let fFar = 0;
    targetColor.current.setRGB(0, 0, 0);

    for (const cfg of SECTION_CONFIGS) {
      const w = snap.sectionWeights[cfg.id];
      if (w <= 0.001) continue;
      totalW += w;
      amb += cfg.lighting.ambientIntensity * w;
      keyI += cfg.lighting.keyIntensity * w;
      fNear += cfg.lighting.fogNear * w;
      fFar += cfg.lighting.fogFar * w;
      scratchColor.current.set(cfg.lighting.accentColor);
      targetColor.current.r += scratchColor.current.r * w;
      targetColor.current.g += scratchColor.current.g * w;
      targetColor.current.b += scratchColor.current.b * w;
    }

    if (totalW > 0.001) {
      const inv = 1 / totalW;
      if (ambientRef.current) {
        ambientRef.current.intensity = THREE.MathUtils.damp(
          ambientRef.current.intensity,
          amb * inv + (isLight ? 0.35 : 0),
          5,
          delta
        );
      }
      if (keyLightRef.current) {
        keyLightRef.current.intensity = THREE.MathUtils.damp(
          keyLightRef.current.intensity,
          keyI * inv + (isLight ? 0.3 : 0),
          5,
          delta
        );
        scratchColor.current.setRGB(
          targetColor.current.r * inv,
          targetColor.current.g * inv,
          targetColor.current.b * inv
        );
        keyLightRef.current.color.lerp(scratchColor.current, Math.min(1, delta * 4));
      }
      if (fogRef.current) {
        fogRef.current.near = THREE.MathUtils.damp(fogRef.current.near, fNear * inv, 4, delta);
        fogRef.current.far = THREE.MathUtils.damp(fogRef.current.far, fFar * inv, 4, delta);
        targetFogColor.current.set(isLight ? "#e6eef8" : TOKENS.colors.obsidian);
        fogRef.current.color.lerp(targetFogColor.current, Math.min(1, delta * 5));
      }
    }
  });

  return (
    <>
      <fog ref={fogRef} attach="fog" args={[TOKENS.colors.obsidian, 9, 30]} />

      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="rect" intensity={1.8} color={TOKENS.colors.electricBlue} scale={[10, 4, 1]} position={[0, 5, -6]} />
          <Lightformer form="rect" intensity={1.05} color="#94a3b8" scale={[8, 2.5, 1]} position={[5, 2, 2]} />
          <Lightformer form="rect" intensity={1.4} color={TOKENS.colors.violet} scale={[8, 3, 1]} position={[-6, -2, -2]} />
        </group>
      </Environment>

      <ambientLight ref={ambientRef} intensity={0.4} color="#cbd5e1" />
      <directionalLight ref={keyLightRef} position={[4, 6, 6]} intensity={1.1} color={TOKENS.colors.iceCyan} />
      <pointLight
        ref={cursorLightRef}
        position={[0, 0.2, 2]}
        intensity={reducedMotion ? 0 : isCompact ? 22 : 36}
        distance={24}
        decay={1}
        color={TOKENS.colors.iceCyan}
      />
      <pointLight
        ref={cursorRimRef}
        position={[0, -0.4, 0]}
        intensity={reducedMotion ? 0 : isCompact ? 14 : 22}
        distance={22}
        decay={1}
        color={TOKENS.colors.violet}
      />

      <group>
        <AtmosphericField3D count={particleCount} reducedMotion={reducedMotion} isLight={isLight} />
        <NeuralStrand3D syncRef={syncRef} reducedMotion={reducedMotion} isCompact={isCompact} />

        <Suspense fallback={null}>
          <HeroAvatar3D syncRef={syncRef} reducedMotion={reducedMotion} isCompact={isCompact} />
        </Suspense>
        <SkillConstellation3D
          syncRef={syncRef}
          reducedMotion={reducedMotion}
          activeCategory={activeSkillCategory}
          hoveredCategory={hoveredSkillCategory}
        />
        <ProjectMonoliths3D
          syncRef={syncRef}
          reducedMotion={reducedMotion}
          accentColor={activeProjectAccent}
        />
        <AchievementTrophy3D syncRef={syncRef} reducedMotion={reducedMotion} />
        <EducationMonolith3D syncRef={syncRef} reducedMotion={reducedMotion} />
        <ContactHorizon3D syncRef={syncRef} reducedMotion={reducedMotion} />
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface PortfolioCanvasProps {
  activeSkillCategory: SkillCategoryId;
  hoveredSkillCategory: SkillCategoryId | null;
  activeProjectAccent: string;
  onReady?: () => void;
}

export default function PortfolioCanvas({
  activeSkillCategory,
  hoveredSkillCategory,
  activeProjectAccent,
  onReady,
}: PortfolioCanvasProps) {
  const settings = useExperienceSettings();
  const { syncRef } = useScrollSync();
  const { theme } = useTheme();
  const [contextLost, setContextLost] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const cleanupContextListenersRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cleanupContextListenersRef.current?.();
    };
  }, []);

  if (!settings.webglSupported) {
    return <FallbackBackdrop />;
  }

  return (
    <CanvasErrorBoundary fallback={<FallbackBackdrop />}>
      <div aria-hidden="true" className="fixed inset-0 z-[1] pointer-events-none">
        {contextLost && <FallbackBackdrop />}
        <Canvas
          frameloop={tabHidden || contextLost ? "never" : "always"}
          dpr={settings.dpr}
          shadows={settings.tier === "desktop"}
          onCreated={({ gl }) => {
            if (process.env.NODE_ENV === "production") {
              gl.debug.checkShaderErrors = false;
            }
            onReady?.();
            const canvas = gl.domElement;
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const onRestored = () => setContextLost(false);
            canvas.addEventListener("webglcontextlost", onLost);
            canvas.addEventListener("webglcontextrestored", onRestored);
            cleanupContextListenersRef.current = () => {
              canvas.removeEventListener("webglcontextlost", onLost);
              canvas.removeEventListener("webglcontextrestored", onRestored);
            };
          }}
          gl={{
            antialias: settings.tier !== "mobile",
            powerPreference: "high-performance",
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          camera={{ fov: 44, near: 0.1, far: 130, position: [0, 0.22, 6.8] }}
        >
          <SceneRig
            syncRef={syncRef}
            reducedMotion={settings.reducedMotion}
            isCompact={settings.tier === "mobile"}
            particleCount={settings.particleCount}
            activeSkillCategory={activeSkillCategory}
            hoveredSkillCategory={hoveredSkillCategory}
            activeProjectAccent={activeProjectAccent}
            isLight={theme === "light"}
          />
        </Canvas>
        <div className="stage-vignette absolute inset-0 pointer-events-none" />
      </div>
    </CanvasErrorBoundary>
  );
}

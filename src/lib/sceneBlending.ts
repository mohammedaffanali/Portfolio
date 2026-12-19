import * as THREE from "three";

interface MaterialBaseline {
  opacity: number;
  transparent: boolean;
  emissiveIntensity: number;
}

const baselineMap = new WeakMap<THREE.Material, MaterialBaseline>();

function captureBaseline(mat: THREE.Material): MaterialBaseline {
  let base = baselineMap.get(mat);
  if (!base) {
    const std = mat as THREE.MeshStandardMaterial;
    base = {
      opacity: typeof mat.opacity === "number" ? mat.opacity : 1,
      transparent: Boolean(mat.transparent),
      emissiveIntensity: typeof std.emissiveIntensity === "number" ? std.emissiveIntensity : 0,
    };
    baselineMap.set(mat, base);
  }
  return base;
}

/**
 * Smoothly blends all mesh/line materials inside a Three.js group by a continuous
 * weight in [0, 1] without cloning materials or losing original material properties.
 */
export function applyGroupBlend(group: THREE.Object3D | null, weight: number) {
  if (!group) return;
  const clamped = Math.max(0, Math.min(1, weight));
  group.visible = clamped > 0.008;
  if (!group.visible) return;

  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.material) return;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      const base = captureBaseline(mat);
      const nextOpacity = base.opacity * clamped;
      mat.opacity = nextOpacity;
      // Preserve original transparency when fully visible; enable transparency during fade
      // Note: changing mat.transparent in Three.js does not require mat.needsUpdate = true (avoids shader recompile)
      const shouldBeTransparent = base.transparent || clamped < 0.99;
      if (mat.transparent !== shouldBeTransparent) {
        mat.transparent = shouldBeTransparent;
      }

      const std = mat as THREE.MeshStandardMaterial;
      if (typeof std.emissiveIntensity === "number" && base.emissiveIntensity > 0) {
        std.emissiveIntensity = base.emissiveIntensity * (0.25 + 0.75 * clamped);
      }
    }
  });
}

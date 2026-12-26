'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createBrushedSteelMaps,
  createTerracottaTextures,
} from './proceduralTextures';
import type { StoryKeyframe } from '@/data/motale';

export interface ScrollState {
  /** Normalized scroll progress across the storytelling timeline (0 -> 1) */
  progress: number;
  /** Active section highlight */
  highlightPart: StoryKeyframe['highlightPart'];
  /** Target rotation Y in radians */
  rotationY: number;
  /** Target tilt X in radians */
  tiltX: number;
  /** Target tilt Z in radians */
  tiltZ: number;
  /** Target vertical offset */
  bottleOffsetY: number;
  /** Target horizontal offset */
  bottleOffsetX: number;
  /** Target camera position */
  cameraPos: [number, number, number];
  /** Target camera lookAt */
  cameraTarget: [number, number, number];
  /** Target camera FOV */
  fov: number;
  /** Exploded view separation (0 = assembled, 1 = exploded) */
  explodeAmount: number;
  /** Key light intensity */
  keyIntensity: number;
  /** Rim light color */
  rimHex: string;
}

interface MotaleBottleProps {
  scrollStateRef: React.MutableRefObject<ScrollState>;
  quality: 'high' | 'low';
  reducedMotion: boolean;
  freeInspect: boolean;
  manualExplode?: boolean;
  overrideRotationY?: number | null;
}

/** Distance from point p to quadratic bezier curve for subtle 3D body groove sculpting */
function distToQuadBezier(
  px: number,
  py: number,
  ax: number,
  ay: number,
  cx: number,
  cy: number,
  bx: number,
  by: number
): number {
  let minD2 = Infinity;
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * ax + 2 * mt * t * cx + t * t * bx;
    const y = mt * mt * ay + 2 * mt * t * cy + t * t * by;
    const dx = px - x;
    const dy = py - y;
    const d2 = dx * dx + dy * dy;
    if (d2 < minD2) minD2 = d2;
  }
  return Math.sqrt(minD2);
}

export function MotaleBottle({
  scrollStateRef,
  quality,
  reducedMotion,
  freeInspect,
  manualExplode = false,
  overrideRotationY = null,
}: MotaleBottleProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const introProgressRef = useRef(reducedMotion ? 1 : 0);

  // Sub-assembly refs for smooth Section 05 exploded-view animation
  const capAssemblyRef = useRef<THREE.Group>(null);
  const gasketMeshRef = useRef<THREE.Mesh>(null);
  const ringMeshRef = useRef<THREE.Mesh>(null);
  const explodeValueRef = useRef(0);

  const radialSegments = quality === 'high' ? 128 : 64;
  const profileSamples = quality === 'high' ? 140 : 68;

  const terracottaTex = useMemo(() => createTerracottaTextures(quality), [quality]);
  const steelTex = useMemo(() => createBrushedSteelMaps(quality), [quality]);

  useEffect(() => {
    return () => {
      terracottaTex.dispose();
      steelTex.dispose();
    };
  }, [terracottaTex, steelTex]);

  /**
   * Authoritative 3D geometry matching "MOTALE Terracotta Bottle Showcase":
   * Total height ≈ 2.79 units (y = -1.35 to +1.44), max diameter ≈ 0.82 -> 3.4:1 tall sculptural silhouette.
   */
  const geometries = useMemo(() => {
    // 1. Tall sculptural organic hourglass body (steel seam -> lower belly -> narrow waist -> wide shoulders -> tapered neck)
    const bodyCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.354, -1.21), // Flush seam meeting brushed steel base
      new THREE.Vector2(0.382, -1.04),
      new THREE.Vector2(0.408, -0.80), // Broad lower belly
      new THREE.Vector2(0.382, -0.50),
      new THREE.Vector2(0.344, -0.22), // Ergonomic narrow waist
      new THREE.Vector2(0.362, 0.08),
      new THREE.Vector2(0.392, 0.34), // Wide rounded upper shoulders
      new THREE.Vector2(0.356, 0.56),
      new THREE.Vector2(0.288, 0.78), // Graceful tapered neck
      new THREE.Vector2(0.246, 0.93),
      new THREE.Vector2(0.236, 0.972), // Top rim under thin metallic ring
      new THREE.Vector2(0.205, 0.972),
    ]);
    const bodyPoints = bodyCurve.getPoints(profileSamples);
    const bodyGeo = new THREE.LatheGeometry(
      bodyPoints,
      radialSegments,
      Math.PI,
      Math.PI * 2
    );

    // Sculpt subtle 3D flowing contour grooves directly into the mesh vertices
    const pos = bodyGeo.attributes.position;
    const uv = bodyGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      // Groove 1: sweeping diagonal from left shoulder to lower-right
      const d1 = distToQuadBezier(u, v, 0.37, 0.62, 0.45, 0.35, 0.54, 0.03);
      // Groove 2: flowing lower arc rising across right side
      const d2 = distToQuadBezier(u, v, 0.46, 0.04, 0.50, 0.28, 0.64, 0.42);
      const d = Math.min(d1, d2);
      if (d < 0.018 && v > 0.02 && v < 0.85) {
        const falloff = Math.cos((d / 0.018) * (Math.PI / 2));
        const indent = 0.0038 * falloff * falloff;
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const r = Math.hypot(x, z);
        if (r > 0.01) {
          const scale = (r - indent) / r;
          pos.setX(i, x * scale);
          pos.setZ(i, z * scale);
        }
      }
    }
    pos.needsUpdate = true;
    bodyGeo.computeVertexNormals();

    // 2. Inner precision threaded neck collar (revealed during Exploded View)
    const neckThreadCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.195, 0.94),
      new THREE.Vector2(0.214, 0.95),
      new THREE.Vector2(0.216, 0.975),
      new THREE.Vector2(0.226, 0.992),
      new THREE.Vector2(0.214, 1.008),
      new THREE.Vector2(0.226, 1.026),
      new THREE.Vector2(0.214, 1.042),
      new THREE.Vector2(0.220, 1.058),
      new THREE.Vector2(0.195, 1.062),
      new THREE.Vector2(0.186, 0.97),
    ]);
    const neckThreadGeo = new THREE.LatheGeometry(
      neckThreadCurve.getPoints(36),
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    neckThreadGeo.computeVertexNormals();

    // 3. Brushed stainless-steel bottom base (sleek tapered cup matching reference)
    const baseCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -1.338), // Recessed underside center
      new THREE.Vector2(0.235, -1.34),
      new THREE.Vector2(0.275, -1.352), // Contact foot bevel
      new THREE.Vector2(0.304, -1.348),
      new THREE.Vector2(0.332, -1.305), // Tapered brushed stainless outer wall
      new THREE.Vector2(0.348, -1.252),
      new THREE.Vector2(0.354, -1.21), // Crisp horizontal seam with terracotta body
      new THREE.Vector2(0.335, -1.204),
    ]);
    const baseGeo = new THREE.LatheGeometry(
      baseCurve.getPoints(48),
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    baseGeo.computeVertexNormals();

    // Underside brushed disc with triple-arch MOTALE emblem
    const undersideDiscGeo = new THREE.CircleGeometry(0.255, radialSegments);

    // 4. Thin metallic stainless-steel ring below the cap
    const ringCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.228, 0.968),
      new THREE.Vector2(0.250, 0.973),
      new THREE.Vector2(0.253, 0.992),
      new THREE.Vector2(0.250, 1.010),
      new THREE.Vector2(0.230, 1.014),
    ]);
    const ringGeo = new THREE.LatheGeometry(
      ringCurve.getPoints(24),
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    ringGeo.computeVertexNormals();

    // 5. Leak-proof silicone sealing gasket
    const gasketGeo = new THREE.TorusGeometry(0.222, 0.016, 20, radialSegments);

    // 6. Thick terracotta-textured screw cap
    const capCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.225, 1.014),
      new THREE.Vector2(0.249, 1.018),
      new THREE.Vector2(0.251, 1.110),
      new THREE.Vector2(0.246, 1.182),
      new THREE.Vector2(0.224, 1.202),
      new THREE.Vector2(0.140, 1.208),
      new THREE.Vector2(0.0, 1.210),
    ]);
    const capGeo = new THREE.LatheGeometry(
      capCurve.getPoints(36),
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    capGeo.computeVertexNormals();

    // 7. Sculpted asymmetric open loop handle (seated flush inside cap rim, exact reference silhouette)
    const handleShape = new THREE.Shape();
    handleShape.moveTo(-0.204, 1.135);
    handleShape.bezierCurveTo(-0.218, 1.230, -0.095, 1.355, 0.095, 1.430);
    handleShape.bezierCurveTo(0.200, 1.468, 0.238, 1.398, 0.226, 1.275);
    handleShape.bezierCurveTo(0.220, 1.215, 0.214, 1.170, 0.204, 1.135);
    handleShape.lineTo(-0.204, 1.135);

    const handleHole = new THREE.Path();
    handleHole.moveTo(-0.114, 1.205);
    handleHole.bezierCurveTo(-0.108, 1.258, -0.010, 1.318, 0.112, 1.344);
    handleHole.bezierCurveTo(0.162, 1.354, 0.172, 1.310, 0.162, 1.245);
    handleHole.bezierCurveTo(0.156, 1.212, 0.138, 1.202, 0.102, 1.200);
    handleHole.bezierCurveTo(0.02, 1.196, -0.062, 1.198, -0.114, 1.205);
    handleShape.holes.push(handleHole);

    const handleGeo = new THREE.ExtrudeGeometry(handleShape, {
      depth: 0.116,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.022,
      bevelSegments: quality === 'high' ? 10 : 5,
      curveSegments: quality === 'high' ? 48 : 24,
    });
    handleGeo.translate(0, 0, -0.058);
    // Normalize ExtrudeGeometry UVs to reasonable scale for uniform micro-pebble texture
    const hUv = handleGeo.attributes.uv;
    for (let i = 0; i < hUv.count; i++) {
      hUv.setXY(i, hUv.getX(i) * 1.4, hUv.getY(i) * 1.4);
    }
    hUv.needsUpdate = true;
    handleGeo.computeVertexNormals();

    return {
      bodyGeo,
      neckThreadGeo,
      baseGeo,
      undersideDiscGeo,
      ringGeo,
      gasketGeo,
      capGeo,
      handleGeo,
    };
  }, [profileSamples, radialSegments, quality]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Materials
  const materials = useMemo(() => {
    const terracottaMat = new THREE.MeshStandardMaterial({
      map: terracottaTex.bodyColorMap,
      bumpMap: terracottaTex.bodyBumpMap,
      bumpScale: 0.011,
      roughnessMap: terracottaTex.bodyRoughnessMap,
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.72,
    });

    const capMat = new THREE.MeshStandardMaterial({
      map: terracottaTex.capColorMap,
      bumpMap: terracottaTex.capBumpMap,
      bumpScale: 0.0085,
      roughnessMap: terracottaTex.capRoughnessMap,
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.74,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      map: steelTex.colorMap,
      roughnessMap: steelTex.roughnessMap,
      bumpMap: steelTex.bumpMap,
      bumpScale: 0.0022,
      color: new THREE.Color('#E0E2DF'),
      metalness: 0.94,
      roughness: 0.21,
      envMapIntensity: 1.5,
    });

    const undersideMat = new THREE.MeshStandardMaterial({
      map: steelTex.undersideMap,
      roughnessMap: steelTex.roughnessMap,
      color: new THREE.Color('#DCDEDB'),
      metalness: 0.92,
      roughness: 0.24,
      envMapIntensity: 1.35,
    });

    const ringMat = new THREE.MeshStandardMaterial({
      map: steelTex.colorMap,
      roughnessMap: steelTex.roughnessMap,
      color: new THREE.Color('#EAE9E4'),
      metalness: 0.96,
      roughness: 0.16,
      envMapIntensity: 1.65,
    });

    const neckThreadMat = new THREE.MeshStandardMaterial({
      map: steelTex.colorMap,
      color: new THREE.Color('#CACCC9'),
      metalness: 0.88,
      roughness: 0.28,
      envMapIntensity: 1.25,
    });

    const gasketMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#252321'),
      roughness: 0.68,
      metalness: 0.04,
    });

    return {
      terracottaMat,
      capMat,
      steelMat,
      undersideMat,
      ringMat,
      neckThreadMat,
      gasketMat,
    };
  }, [terracottaTex, steelTex]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Smooth per-frame deterministic sync
  useFrame((_, delta) => {
    const group = rootGroupRef.current;
    if (!group) return;

    const target = scrollStateRef.current;

    if (introProgressRef.current < 1) {
      introProgressRef.current = Math.min(1, introProgressRef.current + delta * 0.72);
    }
    const t = introProgressRef.current;
    const easeOut = 1 - Math.pow(1 - t, 3);

    const targetScale = reducedMotion ? 1 : 0.86 + 0.14 * easeOut;
    group.scale.setScalar(targetScale);

    const introTurnOffset = reducedMotion ? 0 : (1 - easeOut) * -0.3;
    const desiredRotY =
      overrideRotationY !== null ? overrideRotationY : target.rotationY;

    if (!freeInspect) {
      const damp = reducedMotion ? 1 : Math.min(1, delta * 7.2);
      group.rotation.y = THREE.MathUtils.lerp(
        group.rotation.y,
        desiredRotY + introTurnOffset,
        damp
      );
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.tiltX, damp);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, target.tiltZ, damp);
      group.position.y = THREE.MathUtils.lerp(
        group.position.y,
        target.bottleOffsetY - (1 - easeOut) * 0.14,
        damp
      );
      group.position.x = THREE.MathUtils.lerp(
        group.position.x,
        target.bottleOffsetX,
        damp
      );
    } else {
      const damp = Math.min(1, delta * 5);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, damp);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, 0, damp);
      group.position.y = THREE.MathUtils.lerp(group.position.y, -0.02, damp);
      group.position.x = THREE.MathUtils.lerp(group.position.x, 0, damp);
    }

    // Exploded view separation
    const targetExplode = manualExplode ? 1 : target.explodeAmount;
    const explodeDamp = reducedMotion ? 1 : Math.min(1, delta * 6.2);
    explodeValueRef.current = THREE.MathUtils.lerp(
      explodeValueRef.current,
      targetExplode,
      explodeDamp
    );
    const e = explodeValueRef.current;

    if (capAssemblyRef.current) {
      capAssemblyRef.current.position.y = e * 0.30;
    }
    if (gasketMeshRef.current) {
      gasketMeshRef.current.position.y = 1.012 + e * 0.155;
    }
    if (ringMeshRef.current) {
      ringMeshRef.current.position.y = e * 0.06;
    }
  });

  return (
    <group ref={rootGroupRef} position={[0, -0.02, 0]}>
      {/* Main Tall Organic Hourglass Terracotta Body */}
      <mesh
        geometry={geometries.bodyGeo}
        material={materials.terracottaMat}
        castShadow
        receiveShadow
      />

      {/* Inner Precision Threaded Neck Collar (revealed when exploded) */}
      <mesh
        geometry={geometries.neckThreadGeo}
        material={materials.neckThreadMat}
        castShadow
        receiveShadow
      />

      {/* Brushed Stainless-Steel Bottom Base */}
      <mesh
        geometry={geometries.baseGeo}
        material={materials.steelMat}
        castShadow
        receiveShadow
      />

      {/* Underside Brushed Steel Disc with Triple-Arch MOTALE Emblem */}
      <mesh
        geometry={geometries.undersideDiscGeo}
        material={materials.undersideMat}
        position={[0, -1.339, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* Thin Metallic Stainless-Steel Ring Below Cap */}
      <mesh
        ref={ringMeshRef}
        geometry={geometries.ringGeo}
        material={materials.ringMat}
        castShadow
        receiveShadow
      />

      {/* Leak-Proof Silicone Seal Gasket */}
      <mesh
        ref={gasketMeshRef}
        geometry={geometries.gasketGeo}
        material={materials.gasketMat}
        position={[0, 1.012, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* Thick Terracotta Cap + Asymmetric Open Loop Handle Sub-Assembly */}
      <group ref={capAssemblyRef}>
        <mesh
          geometry={geometries.capGeo}
          material={materials.capMat}
          castShadow
          receiveShadow
        />
        <mesh
          geometry={geometries.handleGeo}
          material={materials.capMat}
          castShadow
          receiveShadow
        />
      </group>
    </group>
  );
}

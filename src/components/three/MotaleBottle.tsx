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
  /** Target camera position */
  cameraPos: [number, number, number];
  /** Target camera lookAt */
  cameraTarget: [number, number, number];
  /** Target camera FOV */
  fov: number;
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
}

export function MotaleBottle({
  scrollStateRef,
  quality,
  reducedMotion,
  freeInspect,
}: MotaleBottleProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const introProgressRef = useRef(reducedMotion ? 1 : 0);

  // Feature indicator ring refs (animated via opacity in useFrame — zero re-renders)
  const handleRingRef = useRef<THREE.Mesh>(null);
  const neckRingRef = useRef<THREE.Mesh>(null);
  const baseRingRef = useRef<THREE.Mesh>(null);

  const radialSegments = quality === 'high' ? 96 : 56;
  const profileSamples = quality === 'high' ? 96 : 56;

  // Generate procedural textures once for the active quality level
  const terracottaTex = useMemo(() => createTerracottaTextures(quality), [quality]);
  const steelTex = useMemo(() => createBrushedSteelMaps(quality), [quality]);

  useEffect(() => {
    return () => {
      terracottaTex.dispose();
      steelTex.dispose();
    };
  }, [terracottaTex, steelTex]);

  // Sculptural geometries built cleanly with SplineCurve + LatheGeometry
  const geometries = useMemo(() => {
    // 1. Terracotta organic hourglass body (matka belly -> sculpted waist -> rounded shoulder -> narrow neck)
    const bodyCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.415, -0.848), // Seats inside steel base lip
      new THREE.Vector2(0.432, -0.76),
      new THREE.Vector2(0.468, -0.56), // Broad matka lower belly
      new THREE.Vector2(0.458, -0.38),
      new THREE.Vector2(0.398, -0.18),
      new THREE.Vector2(0.35, -0.02), // Tactile hourglass waist
      new THREE.Vector2(0.378, 0.16),
      new THREE.Vector2(0.418, 0.34), // Sculpted upper shoulder
      new THREE.Vector2(0.378, 0.46),
      new THREE.Vector2(0.268, 0.55), // Narrowing neck transition
      new THREE.Vector2(0.206, 0.61),
      new THREE.Vector2(0.194, 0.665), // Narrow neck top under collar
      new THREE.Vector2(0.168, 0.665), // Inner neck rim thickness
    ]);
    const bodyPoints = bodyCurve.getPoints(profileSamples);
    // phiStart = Math.PI places u = 0.5 (embossed MOTALE) at +Z front
    const bodyGeo = new THREE.LatheGeometry(
      bodyPoints,
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    bodyGeo.computeVertexNormals();

    // 2. Brushed stainless steel bottom base + recessed underside foot ring
    const baseCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.0, -1.045), // Recessed center underside
      new THREE.Vector2(0.22, -1.048),
      new THREE.Vector2(0.295, -1.072), // Foot contact ring
      new THREE.Vector2(0.35, -1.072),
      new THREE.Vector2(0.395, -1.025), // Bottom chamfer
      new THREE.Vector2(0.422, -0.92),
      new THREE.Vector2(0.426, -0.852), // Upper steel collar
      new THREE.Vector2(0.412, -0.842), // Chamfered lip tucking into terracotta
    ]);
    const basePoints = baseCurve.getPoints(Math.round(profileSamples * 0.6));
    const baseGeo = new THREE.LatheGeometry(
      basePoints,
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    baseGeo.computeVertexNormals();

    // 3. Precision metallic sealing ring at neck-to-cap seam
    const ringCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.188, 0.642),
      new THREE.Vector2(0.214, 0.648),
      new THREE.Vector2(0.217, 0.674),
      new THREE.Vector2(0.214, 0.702),
      new THREE.Vector2(0.194, 0.708),
    ]);
    const ringPoints = ringCurve.getPoints(24);
    const ringGeo = new THREE.LatheGeometry(
      ringPoints,
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    ringGeo.computeVertexNormals();

    // 4. Leak-resistant matte gasket lip between sealing ring and cap
    const gasketGeo = new THREE.CylinderGeometry(0.203, 0.205, 0.018, radialSegments);

    // 5. Precision leak-resistant cap body
    const capCurve = new THREE.SplineCurve([
      new THREE.Vector2(0.192, 0.714),
      new THREE.Vector2(0.212, 0.72),
      new THREE.Vector2(0.212, 0.835),
      new THREE.Vector2(0.198, 0.865),
      new THREE.Vector2(0.14, 0.882),
      new THREE.Vector2(0.0, 0.886),
    ]);
    const capPoints = capCurve.getPoints(32);
    const capGeo = new THREE.LatheGeometry(
      capPoints,
      radialSegments,
      Math.PI,
      Math.PI * 2
    );
    capGeo.computeVertexNormals();

    // 6. Ergonomic integrated sculptural loop handle seamlessly anchored into cap shoulders
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.148, 0.825, 0),
      new THREE.Vector3(-0.172, 0.94, 0),
      new THREE.Vector3(-0.128, 1.038, 0),
      new THREE.Vector3(0, 1.072, 0),
      new THREE.Vector3(0.128, 1.038, 0),
      new THREE.Vector3(0.172, 0.94, 0),
      new THREE.Vector3(0.148, 0.825, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(
      handleCurve,
      quality === 'high' ? 72 : 44,
      0.035,
      quality === 'high' ? 24 : 16,
      false
    );

    // Small integrated fillet bosses where loop meets cap crown
    const filletGeo = new THREE.SphereGeometry(0.044, 24, 18);

    return {
      bodyGeo,
      baseGeo,
      ringGeo,
      gasketGeo,
      capGeo,
      handleGeo,
      filletGeo,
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
      map: terracottaTex.colorMap,
      bumpMap: terracottaTex.bumpMap,
      bumpScale: 0.011,
      roughnessMap: terracottaTex.roughnessMap,
      roughness: 0.88,
      metalness: 0.03,
      envMapIntensity: 0.65,
    });

    const capMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#9B4D33'),
      bumpMap: terracottaTex.bumpMap,
      bumpScale: 0.005,
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.7,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      map: steelTex.colorMap,
      roughnessMap: steelTex.roughnessMap,
      bumpMap: steelTex.bumpMap,
      bumpScale: 0.0025,
      color: new THREE.Color('#D9DBD8'),
      metalness: 0.93,
      roughness: 0.24,
      envMapIntensity: 1.35,
    });

    const ringMat = new THREE.MeshStandardMaterial({
      map: steelTex.colorMap,
      roughnessMap: steelTex.roughnessMap,
      color: new THREE.Color('#E3E1DB'),
      metalness: 0.95,
      roughness: 0.19,
      envMapIntensity: 1.5,
    });

    const gasketMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#30251F'),
      roughness: 0.72,
      metalness: 0.05,
    });

    const ringHighlightMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#F4EFE5'),
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    return {
      terracottaMat,
      capMat,
      steelMat,
      ringMat,
      gasketMat,
      ringHighlightMat,
    };
  }, [terracottaTex, steelTex]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Smooth per-frame deterministic sync (no independent autoplay during scroll)
  useFrame((state, delta) => {
    const group = rootGroupRef.current;
    if (!group) return;

    const target = scrollStateRef.current;

    // Grand Reveal entrance animation on initial load (only runs until introProgress === 1)
    if (introProgressRef.current < 1) {
      introProgressRef.current = Math.min(1, introProgressRef.current + delta * 0.75);
    }
    const t = introProgressRef.current;
    const easeOut = 1 - Math.pow(1 - t, 3);

    // Smooth scale entrance (0.84 -> 1.0)
    const targetScale = reducedMotion ? 1 : 0.84 + 0.16 * easeOut;
    group.scale.setScalar(targetScale);

    // Entrance subtle depth turn (-0.24 rad -> 0) blended into deterministic scroll target
    const introTurnOffset = reducedMotion ? 0 : (1 - easeOut) * -0.32;

    if (!freeInspect) {
      const damp = reducedMotion ? 1 : Math.min(1, delta * 7.5);
      group.rotation.y = THREE.MathUtils.lerp(
        group.rotation.y,
        target.rotationY + introTurnOffset,
        damp
      );
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.tiltX, damp);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, target.tiltZ, damp);
      group.position.y = THREE.MathUtils.lerp(
        group.position.y,
        target.bottleOffsetY - (1 - easeOut) * 0.16,
        damp
      );
    } else {
      // Gently settle upright when entering Free Inspect mode
      const damp = Math.min(1, delta * 5);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, damp);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, 0, damp);
      group.position.y = THREE.MathUtils.lerp(group.position.y, -0.02, damp);
    }

    // Subtle feature highlight pulse for Handle, Neck, Base sections
    const pulse = 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 2.6);
    const active = target.highlightPart;

    if (handleRingRef.current) {
      const mat = handleRingRef.current.material as THREE.MeshBasicMaterial;
      const goal = active === 'handle' ? 0.35 + pulse * 0.25 : 0;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, goal, Math.min(1, delta * 6));
    }
    if (neckRingRef.current) {
      const mat = neckRingRef.current.material as THREE.MeshBasicMaterial;
      const goal = active === 'neck' ? 0.4 + pulse * 0.25 : 0;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, goal, Math.min(1, delta * 6));
    }
    if (baseRingRef.current) {
      const mat = baseRingRef.current.material as THREE.MeshBasicMaterial;
      const goal = active === 'base' ? 0.4 + pulse * 0.25 : 0;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, goal, Math.min(1, delta * 6));
    }
  });

  return (
    <group ref={rootGroupRef} position={[0, -0.05, 0]}>
      {/* Main Organic Hourglass Terracotta Body */}
      <mesh
        geometry={geometries.bodyGeo}
        material={materials.terracottaMat}
        castShadow
        receiveShadow
      />

      {/* Brushed Stainless Steel Bottom Base */}
      <mesh
        geometry={geometries.baseGeo}
        material={materials.steelMat}
        castShadow
        receiveShadow
      />

      {/* Precision Metallic Sealing Ring */}
      <mesh
        geometry={geometries.ringGeo}
        material={materials.ringMat}
        castShadow
        receiveShadow
      />

      {/* Leak-Resistant Silicone Seal Gasket */}
      <mesh
        geometry={geometries.gasketGeo}
        material={materials.gasketMat}
        position={[0, 0.709, 0]}
      />

      {/* Precision Leak-Resistant Cap */}
      <mesh
        geometry={geometries.capGeo}
        material={materials.capMat}
        castShadow
        receiveShadow
      />

      {/* Ergonomic Integrated Sculptural Loop Handle */}
      <mesh
        geometry={geometries.handleGeo}
        material={materials.capMat}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={geometries.filletGeo}
        material={materials.capMat}
        position={[-0.148, 0.852, 0]}
        scale={[1.05, 0.85, 1.05]}
      />
      <mesh
        geometry={geometries.filletGeo}
        material={materials.capMat}
        position={[0.148, 0.852, 0]}
        scale={[1.05, 0.85, 1.05]}
      />

      {/* Subtle 3D Feature Indicator Halos (fade in on matching story sections) */}
      <mesh
        ref={handleRingRef}
        position={[0, 0.965, 0]}
        rotation={[0, 0, 0]}
      >
        <torusGeometry args={[0.215, 0.0035, 12, 64]} />
        <meshBasicMaterial
          color="#F4EFE5"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={neckRingRef}
        position={[0, 0.674, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.242, 0.003, 12, 64]} />
        <meshBasicMaterial
          color="#F4EFE5"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={baseRingRef}
        position={[0, -0.955, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.452, 0.0035, 12, 72]} />
        <meshBasicMaterial
          color="#D8C4A5"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

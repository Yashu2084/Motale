'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { ScrollState } from './MotaleBottle';

interface StudioEnvironmentProps {
  scrollStateRef: React.MutableRefObject<ScrollState>;
  quality: 'high' | 'low';
  reducedMotion: boolean;
  freeInspect: boolean;
}

const _targetVec = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _rimColor = new THREE.Color();

export function StudioEnvironment({
  scrollStateRef,
  quality,
  reducedMotion,
  freeInspect,
}: StudioEnvironmentProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const currentLookAt = useRef(new THREE.Vector3(0, 0.01, 0));
  const wasFreeInspectRef = useRef(false);

  useFrame((state, delta) => {
    const target = scrollStateRef.current;
    const cam = state.camera;

    // One-shot framing reset when entering 360° Inspect from any scroll depth
    if (freeInspect && !wasFreeInspectRef.current) {
      wasFreeInspectRef.current = true;
      const isNarrowDesktop =
        state.size.width >= 1024 && state.size.width <= 1150;
      const zDist = state.size.width < 1024 ? 5.15 : isNarrowDesktop ? 5.3 : 5.05;
      cam.position.set(0, -0.04, zDist);
      cam.lookAt(0, -0.08, 0);
      if (cam instanceof THREE.PerspectiveCamera) {
        cam.fov = 32;
        cam.updateProjectionMatrix();
      }
      if (orbitRef.current) {
        orbitRef.current.target.set(0, -0.08, 0);
        orbitRef.current.update();
      }
    } else if (!freeInspect && wasFreeInspectRef.current) {
      wasFreeInspectRef.current = false;
    }

    if (!freeInspect) {
      const damp = reducedMotion ? 1 : Math.min(1, delta * 5.5);

      const aspect = state.size.width / Math.max(1, state.size.height);
      const isTabletLandscape =
        state.size.width >= 1024 && state.size.width <= 1180;
      const aspectPullback =
        aspect < 0.7 ? 1.12 : isTabletLandscape ? 1.14 : aspect < 1.1 ? 1.06 : 1.0;

      _targetVec.set(
        target.cameraPos[0],
        target.cameraPos[1],
        target.cameraPos[2] * aspectPullback
      );
      cam.position.lerp(_targetVec, damp);

      _targetLook.set(
        target.cameraTarget[0],
        target.cameraTarget[1],
        target.cameraTarget[2]
      );
      currentLookAt.current.lerp(_targetLook, damp);
      cam.lookAt(currentLookAt.current);

      if (cam instanceof THREE.PerspectiveCamera) {
        const nextFov = THREE.MathUtils.lerp(cam.fov, target.fov, damp);
        if (Math.abs(nextFov - cam.fov) > 0.01) {
          cam.fov = nextFov;
          cam.updateProjectionMatrix();
        }
      }
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        target.keyIntensity,
        Math.min(1, delta * 4)
      );
    }

    if (rimLightRef.current) {
      _rimColor.set(target.rimHex);
      rimLightRef.current.color.lerp(_rimColor, Math.min(1, delta * 4));
    }
  });

  return (
    <>
      <ambientLight intensity={0.36} color="#FFF7EE" />
      <hemisphereLight
        intensity={0.58}
        color="#FFF5EA"
        groundColor="#6D4B3A"
      />

      {/* Primary Softbox Key Light (Upper Right-Front) */}
      <directionalLight
        ref={keyLightRef}
        position={[3.6, 4.2, 4.4]}
        intensity={1.5}
        color="#FFF3E6"
        castShadow
        shadow-mapSize-width={quality === 'high' ? 1024 : 512}
        shadow-mapSize-height={quality === 'high' ? 1024 : 512}
        shadow-camera-near={1}
        shadow-camera-far={14}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
        shadow-bias={-0.0004}
      />

      {/* Warm Fill Light (Left) to sculpt organic hourglass silhouette */}
      <directionalLight
        position={[-3.8, 1.5, 2.8]}
        intensity={0.68}
        color="#F0DEC8"
      />

      {/* Sculptural Rim Light (Back-Left) for terracotta & steel edge separation */}
      <spotLight
        ref={rimLightRef}
        position={[-2.6, 3.4, -3.6]}
        intensity={40}
        distance={12}
        angle={0.55}
        penumbra={0.85}
        color="#FFE8D4"
      />

      {/* Under-bounce light for Section 06 Steel Base inspection */}
      <pointLight
        position={[0.6, -2.3, 2.2]}
        intensity={2.8}
        distance={6}
        color="#F5EDE3"
      />

      {/* Self-contained Procedural Studio Environment */}
      <Environment resolution={quality === 'high' ? 256 : 128}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFF7EE"
          position={[0, 4.5, 1.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          color="#FFFDF9"
          position={[4.2, 0.5, 2.2]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[1.1, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#EAD6BE"
          position={[-4.2, 0.2, 1.5]}
          rotation={[0, Math.PI / 2.5, 0]}
          scale={[1.4, 5.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#FFE3C8"
          position={[0, 1.2, -4.5]}
          rotation={[0, 0, 0]}
          scale={[4.5, 3, 1]}
        />
      </Environment>

      {/* Soft grounded studio shadow */}
      <ContactShadows
        position={[0, -1.14, 0]}
        opacity={0.36}
        scale={4.8}
        blur={2.4}
        far={2.6}
        resolution={quality === 'high' ? 512 : 256}
        color="#231914"
      />

      {freeInspect ? (
        <OrbitControls
          ref={orbitRef}
          enablePan={false}
          enableZoom
          minDistance={2.4}
          maxDistance={6.2}
          minPolarAngle={Math.PI * 0.15}
          maxPolarAngle={Math.PI * 0.88}
          dampingFactor={0.07}
          enableDamping
        />
      ) : null}
    </>
  );
}
